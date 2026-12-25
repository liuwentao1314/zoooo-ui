#include "ZUIControls.h"

#include "Framework/Application/SlateApplication.h"
#include "InputCoreTypes.h"
#include "HAL/IConsoleManager.h"
#include "Styling/CoreStyle.h"
#include "Widgets/Input/SButton.h"
#include "Widgets/Layout/SBackgroundBlur.h"
#include "Widgets/Layout/SBorder.h"
#include "Widgets/Layout/SBox.h"
#include "Widgets/Layout/SScrollBox.h"
#include "Widgets/SBoxPanel.h"
#include "Widgets/SOverlay.h"
#include "Widgets/Text/STextBlock.h"

namespace
{
FLinearColor Ink(const TCHAR* Hex, float Alpha = 1.f)
{
    #if PLATFORM_MAC
    // The native Mac Slate output is a 2.2 display curve.
    return FLinearColor::FromPow22Color(FColor::FromHex(Hex)).CopyWithNewOpacity(Alpha);
#else
    return FLinearColor::FromSRGBColor(FColor::FromHex(Hex)).CopyWithNewOpacity(Alpha);
#endif
}
}

void SZUIButton::Construct(const FArguments& Args)
{
    const bool bSecondary = Args._Role == TEXT("secondary");
    const bool bDanger = Args._Role == TEXT("destructive");
    const FLinearColor Text = Ink(TEXT("1B1B20"));
    const FLinearColor Main = Args._Dark ? FLinearColor::White : Text;
    Face.TintColor = bSecondary ? Main.CopyWithNewOpacity(Args._Dark ? .16f : 26.f/255.f)
                                : bDanger ? Ink(TEXT("C6313C")) : Main;
    if (bSecondary && Args._Liquid && !Args._Dark) Face.TintColor = FLinearColor(1.f, 1.f, 1.f, .53f);
    const FLinearColor LabelColor = bSecondary ? Main : Args._Dark && !bDanger ? Text : FLinearColor::White;
    const auto Press = Args._OnPress;
    const auto Surface = SNew(SBorder).BorderImage(&Face).HAlign(HAlign_Fill).VAlign(VAlign_Center)
        .Padding(FMargin(14.f, 8.5f, 14.f, 9.5f)).Visibility(EVisibility::HitTestInvisible)
        [
            SNew(STextBlock).Text(Args._Label).Font(Args._LabelFont.Get(FCoreStyle::GetDefaultFontStyle("Bold", 11)))
            .ColorAndOpacity(LabelColor).AutoWrapText(true).Justification(ETextJustify::Center)
        ];
    Surface->SetRenderTransformPivot(FVector2D(.5f, .5f));
    const auto Button = SNew(SBox).MinDesiredHeight(45.f).WidthOverride(Args._Stretch ? FOptionalSize() : FOptionalSize(154.f))
        [
            SAssignNew(Hit, SButton).ButtonStyle(FCoreStyle::Get(), "NoBorder")
            .ContentPadding(0).HAlign(HAlign_Fill).VAlign(VAlign_Fill)
            .ClickMethod(EButtonClickMethod::DownAndUp).TouchMethod(EButtonTouchMethod::DownAndUp)
            .PressMethod(EButtonPressMethod::DownAndUp)
            .OnPressed_Lambda([Surface, bSecondary] {
                if (!bSecondary) Surface->SetRenderTransform(FSlateRenderTransform(FScale2D(.97f)));
            })
            .OnReleased_Lambda([Surface] { Surface->SetRenderTransform(FSlateRenderTransform()); })
            .OnClicked_Lambda([Press] { Press.ExecuteIfBound(); return FReply::Handled(); })
            [ Surface ]
        ];
    if (Args._FocusRing)
    {
        ChildSlot
        [
            SNew(SOverlay)
            + SOverlay::Slot()[ Button ]
            + SOverlay::Slot().Padding(-5.f)
            [
                SNew(SBorder).BorderImage(&FocusOutline).Padding(0)
                .Visibility_Lambda([this] {
                    return Hit->HasKeyboardFocus() ? EVisibility::HitTestInvisible : EVisibility::Hidden;
                })
            ]
        ];
    }
    else ChildSlot[ Button ];
}

void SZUIPanel::Construct(const FArguments& Args)
{
    const bool bTryBlur = Args._Glass && Args._Sampling;
    Fill.TintColor = bTryBlur ? (Args._Dark ? Ink(TEXT("080A11"), .08f) : Ink(TEXT("191C27"), .82f))
        : (Args._Dark || Args._Glass ? Ink(TEXT("222438")) : FLinearColor::White);
    if (bTryBlur && Args._GlassTint.IsSet()) Fill.TintColor = Args._GlassTint.GetValue();
    const auto Card = SNew(SBorder).BorderImage(&Fill).Padding(24.f)[ Args._Content.Widget ];
    if (bTryBlur)
    {
        // UE 5.8 applies the mask in the downsampled texture at strength 40.
        const auto* Downsample = IConsoleManager::Get().FindConsoleVariable(TEXT("Slate.BackgroundBlurDownsample"));
        const float Radius = !Downsample || Downsample->GetInt() ? 34.f / 4.f : 34.f;
        ChildSlot
        [
            SAssignNew(Blur, SBackgroundBlur).Padding(0).BlurStrength(40.f).bApplyAlphaToBlur(false)
            .CornerRadius(FVector4(Radius, Radius, Radius, Radius)).LowQualityFallbackBrush(&Fallback)[ Card ]
        ];
    }
    else ChildSlot[ Card ];
}

bool SZUIPanel::IsSamplingRequested() const { return Blur && !Blur->IsUsingLowQualityFallbackBrush(); }

void SZUIConfirmation::Construct(const FArguments& Args)
{
    Options = Args;
    SetVisibility(EVisibility::Collapsed);
}

void SZUIConfirmation::SetPending(bool bPending)
{
    if (!bOpen || bClosing || bPending == bBusy) return;
    bBusy = bPending;
    if (bBusy) FSlateApplication::Get().SetKeyboardFocus(AsShared());
    for (const auto& Item : FocusOrder) Item->SetEnabled(!bBusy);
    if (!bBusy) FSlateApplication::Get().SetKeyboardFocus(Initial);
}

void SZUIConfirmation::Request(const FString& Id, bool bDismiss)
{
    if (!bOpen || bClosing || bBusy) return;
    (bDismiss ? Options._OnDismiss : Options._OnAction).ExecuteIfBound(Id);
}

void SZUIConfirmation::Open()
{
    const auto& P = Options._Preset;
    if ((bOpen && !bClosing) || P.Actions.Num() != 2 || P.Actions[0].Id == P.Actions[1].Id ||
        P.Actions[0].Role != TEXT("secondary") ||
        (P.Actions[1].Role != TEXT("primary") && P.Actions[1].Role != TEXT("destructive"))) return;
    const FString First = P.InitialFocus.IsEmpty() ? P.Actions[0].Id : P.InitialFocus;
    auto Text = [this](const FZUIText& T) {
        if (!T.bKey) return FText::FromString(T.Value);
        return Options._Translate ? Options._Translate(T.Value) : FText::GetEmpty();
    };
    if (Text(P.Title).IsEmpty() || !P.Actions.ContainsByPredicate([&](const FZUIAction& A) {
        return A.Id == First && !A.bDisabled && A.Role != TEXT("destructive");
    })) return;
    for (const auto& A : P.Actions) if (A.Id.IsEmpty() || Text(A.Label).IsEmpty()) return;
    if (!bClosing) Previous = FSlateApplication::Get().GetKeyboardFocusedWidget();
    ++Generation;
    bOpen = true;
    bClosing = bBusy = false;
    SetRenderOpacity(1.f);
    SetVisibility(EVisibility::Visible);
    FocusOrder.Reset();
    const bool bDark = P.Theme == TEXT("dark");
    const auto Color = bDark || P.bGlass ? FLinearColor::White : Ink(TEXT("1B1B20"));
    const auto Row = SNew(SHorizontalBox);
    for (int32 I = 0; I < P.Actions.Num(); ++I)
    {
        const auto& A = P.Actions[I];
        auto Button = SNew(SZUIButton).Label(Text(A.Label)).LabelFont(Options._LabelFont).Role(A.Role).Dark(P.bGlass || bDark).Stretch(true)
            .FocusRing(!!Options._ComposePanel).Liquid(Options._Liquid)
            .IsEnabled(!A.bDisabled).OnPress(FSimpleDelegate::CreateSPLambda(this, [this, Ticket=Generation, Id=A.Id] { if (Ticket == Generation) Request(Id, false); }));
        Row->AddSlot().FillWidth(1.f).Padding(I ? 13.f : 0.f, 0, 0, 0)[ Button ];
        if (!A.bDisabled) FocusOrder.Add(Button->GetButton());
        if (First == A.Id) Initial = Button->GetButton();
    }
    TSharedPtr<SWidget> CloseIcon = Options._CloseIcon;
    if (!CloseIcon) CloseIcon = SNew(STextBlock).Text(FText::FromString(TEXT("×"))).ColorAndOpacity(Color).Font(FCoreStyle::GetDefaultFontStyle("Regular", 18));
    const auto CloseButton = SNew(SButton).ButtonStyle(FCoreStyle::Get(), "NoBorder").ContentPadding(0)
        .OnClicked(FOnClicked::CreateSPLambda(this, [this, Ticket=Generation] { if (Ticket == Generation) Request(TEXT("closeButton"), true); return FReply::Handled(); }))
        [ CloseIcon.ToSharedRef() ];
    FocusOrder.Add(CloseButton);
    if (Options._ComposePanel)
    {
        ChildSlot[ Options._ComposePanel(CloseButton, Row) ];
        FSlateApplication::Get().SetKeyboardFocus(Initial);
        return;
    }
    ChildSlot.HAlign(HAlign_Center).VAlign(VAlign_Center)
    [
        SNew(SBox).WidthOverride(369.f)
        [
            SAssignNew(Panel, SZUIPanel).Glass(P.bGlass).Dark(bDark).Sampling(Options._Sampling)
            [
                SNew(SScrollBox)
                + SScrollBox::Slot()
                [
                    SNew(SVerticalBox)
                    + SVerticalBox::Slot().AutoHeight().HAlign(HAlign_Right)
                    [ SNew(SBox).HeightOverride(32).WidthOverride(32)[ CloseButton ] ]
                    + SVerticalBox::Slot().AutoHeight().Padding(0, 39, 0, 24)
                    [ SNew(STextBlock).Text(Text(P.Title)).Font(Options._TitleFont.Get(FCoreStyle::GetDefaultFontStyle("Bold", 14)))
                      .ColorAndOpacity(Color).AutoWrapText(true) ]
                    + SVerticalBox::Slot().AutoHeight()[ Row ]
                ]
            ]
        ]
    ];
    FSlateApplication::Get().SetKeyboardFocus(Initial);
}

bool SZUIConfirmation::IsSamplingRequested() const { return Panel && Panel->IsSamplingRequested(); }

FReply SZUIConfirmation::OnPreviewKeyDown(const FGeometry&, const FKeyEvent& Key)
{
    const FKey K = Key.GetKey();
    if (K == EKeys::Escape || K == EKeys::Gamepad_FaceButton_Right || K == EKeys::Android_Back)
    {
        if (!Key.IsRepeat()) Request(K == EKeys::Escape ? TEXT("escape") : TEXT("back"), true);
        return FReply::Handled();
    }
    if (bBusy || bClosing) return FReply::Handled();
    if (K == EKeys::Tab || K == EKeys::Left || K == EKeys::Right || K == EKeys::Gamepad_DPad_Left || K == EKeys::Gamepad_DPad_Right)
    {
        int32 Idx = 0;
        for (int32 I = 0; I < FocusOrder.Num(); ++I) if (FocusOrder[I]->HasKeyboardFocus()) Idx = I;
        const int32 Direction = Key.IsShiftDown() || K == EKeys::Left || K == EKeys::Gamepad_DPad_Left ? -1 : 1;
        return FReply::Handled().SetUserFocus(FocusOrder[(Idx+Direction+FocusOrder.Num()) % FocusOrder.Num()].ToSharedRef());
    }
    return FReply::Unhandled();
}

void SZUIConfirmation::Close()
{
    if (!bOpen || bClosing) return;
    bClosing = true;
    Elapsed = 0;
    RegisterActiveTimer(0.f, FWidgetActiveTimerDelegate::CreateSP(this, &SZUIConfirmation::ExitFrame, Generation));
}

EActiveTimerReturnType SZUIConfirmation::ExitFrame(double, float Delta, uint32 Ticket)
{
    if (Ticket != Generation) return EActiveTimerReturnType::Stop;
    Elapsed += Delta;
    SetRenderOpacity(FMath::Max(0.f, 1.f - Elapsed/.15f));
    if (Elapsed < .15f) return EActiveTimerReturnType::Continue;
    SetVisibility(EVisibility::Collapsed);
    ChildSlot[ SNullWidget::NullWidget ];
    Panel.Reset();
    Initial.Reset();
    FocusOrder.Reset();
    bOpen = bClosing = bBusy = false;
    if (Previous.IsValid()) FSlateApplication::Get().SetKeyboardFocus(Previous.Pin());
    Previous.Reset();
    Options._AfterClose.ExecuteIfBound();
    return EActiveTimerReturnType::Stop;
}
