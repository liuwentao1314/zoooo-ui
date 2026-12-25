#include "ZUIHostView.h"

#include "Brushes/SlateRoundedBoxBrush.h"
#include "Engine/Font.h"
#include "Engine/GameViewportClient.h"
#include "Interfaces/IPluginManager.h"
#include "JsEnv.h"
#include "Materials/Material.h"
#include "Materials/MaterialInstanceDynamic.h"
#include "Widgets/Images/SImage.h"
#include "Widgets/Layout/SBorder.h"
#include "Widgets/Layout/SBox.h"
#include "Widgets/SBoxPanel.h"
#include "Widgets/Text/STextBlock.h"

IMPLEMENT_MODULE(FDefaultModuleImpl, ZooooUIRuntime)

namespace
{
// Don't resolve modules through the working directory, node_modules or a developer server.
class FHostLoader final : public puerts::DefaultJSModuleLoader
{
public:
    explicit FHostLoader(const FString& ScriptDir) : DefaultJSModuleLoader(ScriptDir) {}

    bool Search(const FString&, const FString& Name, FString& Path, FString& Absolute) override
    {
        if (Name == TEXT("ZUIHost") || Name == TEXT("ZUIHost.js"))
        {
            return CheckExists(ScriptRoot / TEXT("ZUIHost.js"), Path, Absolute);
        }
        if (Name.StartsWith(TEXT("puerts/")) && !Name.Contains(TEXT("..")) && !Name.Contains(TEXT("\\")))
        {
            return SearchModuleInDir(FPaths::ProjectContentDir() / TEXT("JavaScript"), Name, Path, Absolute);
        }
        return false;
    }
};

class SZUIHostPane final : public SCompoundWidget
{
public:
    SLATE_BEGIN_ARGS(SZUIHostPane) {}
    SLATE_END_ARGS()

    void Construct(const FArguments&, UFont* InFont, UMaterialInstanceDynamic* InMaterial,
                   const FString& Heading, const FString& Caption)
    {
        Stripe.DrawAs = ESlateBrushDrawType::Image;
        Stripe.SetResourceObject(InMaterial);
        SetVisibility(EVisibility::HitTestInvisible);
        ChildSlot
        .HAlign(HAlign_Center)
        .VAlign(VAlign_Center)
        [
            SNew(SBorder).BorderImage(&Panel).Padding(FMargin(28.f, 24.f))
            [
                SNew(SHorizontalBox)
                + SHorizontalBox::Slot().AutoWidth().Padding(0, 3, 20, 3)
                [
                    SNew(SBox).WidthOverride(5.f)[ SNew(SImage).Image(&Stripe) ]
                ]
                + SHorizontalBox::Slot().AutoWidth()
                [
                    SNew(SVerticalBox)
                    + SVerticalBox::Slot().AutoHeight()
                    [
                        SNew(STextBlock).Text(FText::FromString(Heading))
                        .Font(FSlateFontInfo(InFont, 24, TEXT("Bold")))
                        .ColorAndOpacity(FLinearColor(0.012f, 0.018f, 0.048f))
                    ]
                    + SVerticalBox::Slot().AutoHeight().Padding(0, 5, 0, 12)
                    [
                        SNew(STextBlock).Text(FText::FromString(Caption))
                        .Font(FSlateFontInfo(InFont, 13, TEXT("Regular")))
                        .ColorAndOpacity(FLinearColor(0.11f, 0.14f, 0.22f))
                    ]
                    + SVerticalBox::Slot().AutoHeight()
                    [
                        SNew(STextBlock).Text(NSLOCTEXT("ZUIHost", "Keys", "Space   Show / hide       R   Rebuild"))
                        .Font(FSlateFontInfo(InFont, 10, TEXT("Regular")))
                        .ColorAndOpacity(FLinearColor(0.16f, 0.19f, 0.28f))
                    ]
                ]
            ]
        ];
    }

private:
    FSlateRoundedBoxBrush Panel{FLinearColor(0.955f, 0.965f, 1.f), 20.f};
    FSlateBrush Stripe;
};
}

bool UZUIHostView::Mount(UGameViewportClient* Target, int32 InSerial)
{
    if (!IsValid(Target) || Root || bConfiguring || InSerial < 1)
    {
        return false;
    }
    const TSharedPtr<IPlugin> Plugin = IPluginManager::Get().FindPlugin(TEXT("ZooooUI"));
    if (!Plugin) return false;
    auto Loader = std::make_shared<FHostLoader>(Plugin->GetContentDir() / TEXT("JavaScript"));
    FString Path, Absolute;
    if (!Loader->Search({}, TEXT("ZUIHost"), Path, Absolute)) return false;

    Font = LoadObject<UFont>(nullptr, TEXT("/Engine/EngineFonts/Roboto.Roboto"));
    UMaterial* Base = LoadObject<UMaterial>(nullptr, TEXT("/ZooooUI/Materials/M_ZUIHost.M_ZUIHost"));
    if (!Font || !Base || Base->MaterialDomain != MD_UI)
    {
        Unmount();
        return false;
    }
    Material = UMaterialInstanceDynamic::Create(Base, this);
    if (!Material)
    {
        Unmount();
        return false;
    }
    Serial = InSerial;
    {
        TGuardValue<bool> Guard(bConfiguring, true);
        puerts::FJsEnv Env(Loader, std::make_shared<puerts::FDefaultLogger>(), -1);
        Env.Start(TEXT("ZUIHost"), {{TEXT("surface"), this}});
    }
    if (!Root || !IsValid(Target))
    {
        Unmount();
        return false;
    }
    Viewport = Target;
    Target->AddViewportWidgetContent(Root.ToSharedRef(), 10);
    if (!Root->GetParentWidget())
    {
        Unmount();
        return false;
    }
    UE_LOG(LogTemp, Display, TEXT("ZUI_MOUNT serial=%d script=%s font=%s material=%s"), Serial, *Path,
           *Font->GetPathName(), *Base->GetPathName());
    return true;
}

void UZUIHostView::ApplyHost(int32 InSerial, const FString& Heading, const FString& Caption, const FString& Accent)
{
    if (!bConfiguring || InSerial != Serial || Root || Heading.IsEmpty() || Caption.IsEmpty()) return;
    Material->SetVectorParameterValue(TEXT("Accent"), FLinearColor::FromSRGBColor(FColor::FromHex(Accent)));
    Root = SNew(SZUIHostPane, Font.Get(), Material.Get(), Heading, Caption);
}

bool UZUIHostView::HasLayout() const
{
    if (!Root || !Root->GetParentWidget() || !Viewport.IsValid()) return false;
    const auto Size = Root->GetTickSpaceGeometry().GetLocalSize();
    return Size.X > 0 && Size.Y > 0;
}

void UZUIHostView::Unmount()
{
    if (Root && Viewport.IsValid()) Viewport->RemoveViewportWidgetContent(Root.ToSharedRef());
    Root.Reset();
    Viewport.Reset();
    Material = nullptr;
    Font = nullptr;
    Serial = 0;
}

void UZUIHostView::BeginDestroy()
{
    Unmount();
    Super::BeginDestroy();
}
