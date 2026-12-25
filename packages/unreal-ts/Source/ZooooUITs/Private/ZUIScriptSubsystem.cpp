#include "ZUIScriptSubsystem.h"

#include "Engine/GameViewportClient.h"
#include "Engine/World.h"
#include "Framework/Application/SlateApplication.h"
#include "GameFramework/PlayerController.h"
#include "Interfaces/IPluginManager.h"
#include "JsEnv.h"
#include "TimerManager.h"
#include "Widgets/Input/SButton.h"
#include "Widgets/Layout/SBox.h"
#include "Widgets/SOverlay.h"
#include "Widgets/SBoxPanel.h"
#include "Widgets/Text/STextBlock.h"
#include "ZUIControls.h"

IMPLEMENT_MODULE(FDefaultModuleImpl, ZooooUITs)
DEFINE_LOG_CATEGORY_STATIC(LogZooooUITs, Log, All);

#if WITH_EDITOR && WITH_DEV_AUTOMATION_TESTS
void RunZUIScriptSmoke(TWeakPtr<SWidget> Tree);
#endif

namespace
{
class FZUIScriptLoader final : public puerts::DefaultJSModuleLoader
{
public:
    explicit FZUIScriptLoader(FString InSDK)
        : DefaultJSModuleLoader(FPaths::ProjectContentDir() / TEXT("JavaScript/ZooooUI")), SDK(MoveTemp(InSDK)) {}

    bool Search(const FString& From, const FString& Name, FString& Path, FString& Absolute) override
    {
        if (Name == TEXT("@zoooo/ue")) return CheckExists(SDK, Path, Absolute);
        if (Name.Contains(TEXT("\\")) || Name.Contains(TEXT(":")) || !FPaths::IsRelative(Name)) return false;
        if (Name.StartsWith(TEXT("puerts/")) && !Name.Contains(TEXT("..")))
            return SearchModuleInDir(FPaths::ProjectContentDir() / TEXT("JavaScript"), Name, Path, Absolute);
        // PuerTS removes the leading "./". Permit local TS modules but never search the process cwd.
        FString Local = FPaths::ConvertRelativePathToFull((From.IsEmpty() ? ScriptRoot : From) / Name);
        if (!FPaths::IsUnderDirectory(Local, FPaths::ConvertRelativePathToFull(ScriptRoot))) return false;
        if (Name.EndsWith(TEXT(".js"))) return CheckExists(Local, Path, Absolute);
        return CheckExists(Local + TEXT(".js"), Path, Absolute) || CheckExists(Local / TEXT("index.js"), Path, Absolute);
    }
private:
    FString SDK;
};
}

void UZUIScriptSubsystem::OnWorldBeginPlay(UWorld& World)
{
    Super::OnWorldBeginPlay(World);
    if (World.IsGameWorld() && World.GetNetMode() != NM_DedicatedServer && !IsRunningCommandlet())
        Startup = World.GetTimerManager().SetTimerForNextTick(this, &UZUIScriptSubsystem::Start);
}

void UZUIScriptSubsystem::Start()
{
    UGameViewportClient* Target = GetWorld()->GetGameViewport();
    if (!IsValid(Target) || Env || !FSlateApplication::IsInitialized()) return;
    const auto Plugin = IPluginManager::Get().FindPlugin(TEXT("ZooooUITs"));
    if (!Plugin) return;
    auto Loader = std::make_shared<FZUIScriptLoader>(Plugin->GetContentDir() / TEXT("JavaScript/index.js"));
    FString Path, Absolute;
    if (!Loader->Search({}, TEXT("@zoooo/ue"), Path, Absolute) || !Loader->Search({}, TEXT("main"), Path, Absolute))
    {
        UE_LOG(LogTemp, Error, TEXT("ZUI_TS missing SDK or Content/JavaScript/ZooooUI/main.js"));
        return;
    }
    Viewport = Target;
    Root = SNew(SOverlay).Visibility(EVisibility::SelfHitTestInvisible)
        + SOverlay::Slot().HAlign(HAlign_Center).VAlign(VAlign_Center)
        [ SAssignNew(BaseLayer, SBox).Visibility(EVisibility::SelfHitTestInvisible) ]
        + SOverlay::Slot()
        [ SAssignNew(ModalLayer, SBox).Visibility(EVisibility::SelfHitTestInvisible) ];
    Target->AddViewportWidgetContent(Root.ToSharedRef(), 20);
    Env = MakeShared<puerts::FJsEnv>(Loader, std::make_shared<puerts::FDefaultLogger>(), -1);
    Env->Start(TEXT("main"), {{TEXT("zooooUI"), this}});
    if (!Events.IsBound())
    {
        UE_LOG(LogTemp, Error, TEXT("ZUI_TS main.js did not bind @zoooo/ue"));
        Stop();
        return;
    }
    UE_LOG(LogTemp, Display, TEXT("ZUI_TS loaded @zoooo/ue entry=%s"), *Path);
#if WITH_EDITOR && WITH_DEV_AUTOMATION_TESTS
    RunZUIScriptSmoke(Root);
#endif
}

bool UZUIScriptSubsystem::Present(const FString& Title, bool bGlass, const FString& Text, const FString& Role, bool bFocus)
{
    if (!BaseLayer || (Title.IsEmpty() && Text.IsEmpty())) return false;
    ++Revision;
    TSharedPtr<SZUIButton> Button;
    if (!Text.IsEmpty())
    {
        Button = SNew(SZUIButton).Label(FText::FromString(Text)).Role(Role).Dark(bGlass)
            .OnPress(FSimpleDelegate::CreateWeakLambda(this, [this, Token = Revision] {
                if (Token == Revision && (!Dialog || !Dialog->IsOpen())) Emit(TEXT("press"));
            }));
    }
    TSharedRef<SWidget> Content = SNullWidget::NullWidget;
    if (!Title.IsEmpty())
    {
        const auto Column = SNew(SVerticalBox)
            + SVerticalBox::Slot().AutoHeight().HAlign(HAlign_Center)
            [
                SNew(STextBlock).Text(FText::FromString(Title))
                .Font(FCoreStyle::GetDefaultFontStyle("Bold", 16))
                .ColorAndOpacity(bGlass ? FLinearColor::White : FLinearColor(0.012f, 0.012f, 0.017f))
                .WrapTextAt(300.f).Justification(ETextJustify::Center)
            ];
        if (Button) Column->AddSlot().AutoHeight().HAlign(HAlign_Center).Padding(0, 20, 0, 0)[ Button.ToSharedRef() ];
        Content = SNew(SZUIPanel).Glass(bGlass)[ Column ];
    }
    else Content = Button.ToSharedRef();
    BaseLayer->SetContent(Content);
    if (Button && bFocus && (!Dialog || !Dialog->IsOpen()))
        FSlateApplication::Get().SetKeyboardFocus(Button->GetButton());
    return true;
}

void UZUIScriptSubsystem::HideSurface()
{
    ++Revision;
    if (BaseLayer) BaseLayer->SetContent(SNullWidget::NullWidget);
}

bool UZUIScriptSubsystem::OpenDialog(const FString& Title, bool bGlass, const FString& Cancel,
                                    const FString& Confirm, bool bDanger)
{
    if (!ModalLayer || (Dialog && Dialog->IsOpen())) return false;
    FZUIConfirmationPreset Preset;
    Preset.Title = {Title};
    Preset.bGlass = bGlass;
    Preset.Actions = {{TEXT("cancel"), {Cancel}, TEXT("secondary")},
                      {TEXT("confirm"), {Confirm}, bDanger ? TEXT("destructive") : TEXT("primary")}};
    Dialog = SNew(SZUIConfirmation).Preset(Preset)
        .OnAction_UObject(this, &UZUIScriptSubsystem::Emit)
        .OnDismiss_UObject(this, &UZUIScriptSubsystem::Emit)
        .AfterClose_UObject(this, &UZUIScriptSubsystem::Released);
    ModalLayer->SetContent(Dialog.ToSharedRef());
    Dialog->Open();
    return Dialog->IsOpen();
}

void UZUIScriptSubsystem::Emit(FString EventName)
{
    UE_LOG(LogZooooUITs, Verbose, TEXT("ZUI_TS_EVENT %s"), *EventName);
    if (Env) Events.Broadcast(EventName);
}

void UZUIScriptSubsystem::Released()
{
    ModalLayer->SetContent(SNullWidget::NullWidget);
    Dialog.Reset();
    Emit(TEXT("closed"));
}

void UZUIScriptSubsystem::CloseDialog() { if (Dialog) Dialog->Close(); }
void UZUIScriptSubsystem::SetPending(bool bValue) { if (Dialog) Dialog->SetPending(bValue); }

void UZUIScriptSubsystem::SetCursorVisible(bool bValue)
{
    APlayerController* PC = GetWorld()->GetFirstPlayerController();
    if (!PC || !PC->IsLocalPlayerController()) return;
    if (CursorOwner.Get() != PC)
    {
        CursorOwner = PC;
        bPreviousCursor = PC->bShowMouseCursor;
    }
    bRequestedCursor = bValue;
    PC->SetShowMouseCursor(bValue);
}

void UZUIScriptSubsystem::Stop()
{
    if (GetWorld()) GetWorld()->GetTimerManager().ClearTimer(Startup);
    if (!Env) return;
    ++Revision;
    Events.Clear();
    if (CursorOwner.IsValid() && CursorOwner->bShowMouseCursor == bRequestedCursor)
        CursorOwner->SetShowMouseCursor(bPreviousCursor);
    CursorOwner.Reset();
    if (Viewport.IsValid() && Root) Viewport->RemoveViewportWidgetContent(Root.ToSharedRef());
    Dialog.Reset();
    BaseLayer.Reset();
    ModalLayer.Reset();
    Root.Reset();
    Viewport.Reset();
    Env.Reset();
    UE_LOG(LogTemp, Display, TEXT("ZUI_TS stopped"));
}

void UZUIScriptSubsystem::OnWorldEndPlay(UWorld& World)
{
    Stop();
    Super::OnWorldEndPlay(World);
}

void UZUIScriptSubsystem::Deinitialize()
{
    Stop();
    Super::Deinitialize();
}
