#pragma once

#include "CoreMinimal.h"
#include "Brushes/SlateRoundedBoxBrush.h"
#include "Widgets/SCompoundWidget.h"

class SButton;
class SBackgroundBlur;

struct FZUIText
{
    FString Value;
    bool bKey = false;
};

struct FZUIAction
{
    FString Id;
    FZUIText Label;
    FString Role;
    bool bDisabled = false;
};

struct FZUIConfirmationPreset
{
    FZUIText Title;
    TArray<FZUIAction> Actions;
    FString InitialFocus;
    FString Theme;
    bool bGlass = false;
};

class ZOOOOUIRUNTIME_API SZUIButton final : public SCompoundWidget
{
public:
    SLATE_BEGIN_ARGS(SZUIButton) : _Role(TEXT("primary")), _Dark(false), _Stretch(false), _FocusRing(false), _Liquid(false) {}
        SLATE_ARGUMENT(TOptional<FSlateFontInfo>, LabelFont)
        SLATE_ARGUMENT(FText, Label)
        SLATE_ARGUMENT(FString, Role)
        SLATE_ARGUMENT(bool, Dark)
        SLATE_ARGUMENT(bool, Stretch)
        SLATE_ARGUMENT(bool, FocusRing)
        SLATE_ARGUMENT(bool, Liquid)
        SLATE_EVENT(FSimpleDelegate, OnPress)
    SLATE_END_ARGS()

    void Construct(const FArguments& Args);
    TSharedPtr<SButton> GetButton() const { return Hit; }

private:
    TSharedPtr<SButton> Hit;
    FSlateRoundedBoxBrush FocusOutline{FLinearColor::Transparent, 27.5f, FLinearColor::FromSRGBColor(FColor(0,144,255)), 2.f};
    FSlateRoundedBoxBrush Face{FLinearColor::White, 22.5f};
};

class ZOOOOUIRUNTIME_API SZUIPanel final : public SCompoundWidget
{
public:
    SLATE_BEGIN_ARGS(SZUIPanel) : _Glass(false), _Dark(false), _Sampling(true) {}
        SLATE_ARGUMENT(bool, Glass)
        SLATE_ARGUMENT(TOptional<FLinearColor>, GlassTint)
        SLATE_ARGUMENT(bool, Dark)
        SLATE_ARGUMENT(bool, Sampling)
        SLATE_DEFAULT_SLOT(FArguments, Content)
    SLATE_END_ARGS()

    void Construct(const FArguments& Args);
    bool IsSamplingRequested() const;

private:
    TSharedPtr<SBackgroundBlur> Blur;
    FSlateRoundedBoxBrush Fill{FLinearColor::White, 34.f};
    FSlateRoundedBoxBrush Fallback{FLinearColor(0.017f, 0.018f, 0.038f), 34.f};
};

DECLARE_DELEGATE_OneParam(FZUIIntent, FString)

/** Optional host layout. The dialog keeps ownership of actions, focus, pending state and dismissal. */
using FZUIComposePanel = TFunction<TSharedRef<SWidget>(TSharedRef<SWidget> Close, TSharedRef<SWidget> Actions)>;

/** Keep this widget mounted through Close. Only its owner may request an exit. */
class ZOOOOUIRUNTIME_API SZUIConfirmation final : public SCompoundWidget
{
public:
    SLATE_BEGIN_ARGS(SZUIConfirmation) : _Liquid(false), _Sampling(true) {}
        SLATE_ARGUMENT(FZUIComposePanel, ComposePanel)
        SLATE_ARGUMENT(TSharedPtr<SWidget>, CloseIcon)
        SLATE_ARGUMENT(bool, Liquid)
        SLATE_ARGUMENT(TOptional<FSlateFontInfo>, LabelFont)
        SLATE_ARGUMENT(TOptional<FSlateFontInfo>, TitleFont)
        SLATE_ARGUMENT(FZUIConfirmationPreset, Preset)
        SLATE_ARGUMENT(TFunction<FText(const FString&)>, Translate)
        SLATE_ARGUMENT(bool, Sampling)
        SLATE_EVENT(FZUIIntent, OnAction)
        SLATE_EVENT(FZUIIntent, OnDismiss)
        SLATE_EVENT(FSimpleDelegate, AfterClose)
    SLATE_END_ARGS()

    void Construct(const FArguments& Args);
    void Open();
    void Close();
    void SetPending(bool bPending);
    TSharedPtr<SButton> GetInitialFocus() const { return Initial; }
    bool IsOpen() const { return bOpen; }
    bool IsSamplingRequested() const;
    virtual FReply OnPreviewKeyDown(const FGeometry&, const FKeyEvent& Key) override;
    virtual FReply OnKeyDown(const FGeometry&, const FKeyEvent&) override { return FReply::Handled(); }
    virtual FReply OnKeyUp(const FGeometry&, const FKeyEvent&) override { return FReply::Handled(); }
    virtual FReply OnMouseButtonDown(const FGeometry&, const FPointerEvent&) override { return FReply::Handled(); }
    virtual FReply OnMouseButtonUp(const FGeometry&, const FPointerEvent&) override { return FReply::Handled(); }
    virtual FReply OnMouseWheel(const FGeometry&, const FPointerEvent&) override { return FReply::Handled(); }
    virtual FReply OnTouchStarted(const FGeometry&, const FPointerEvent&) override { return FReply::Handled(); }
    virtual FReply OnTouchEnded(const FGeometry&, const FPointerEvent&) override { return FReply::Handled(); }
    virtual bool SupportsKeyboardFocus() const override { return true; }

private:
    void Request(const FString& Id, bool bDismiss);
    EActiveTimerReturnType ExitFrame(double Now, float Delta, uint32 Ticket);
    FArguments Options;
    TWeakPtr<SWidget> Previous;
    TArray<TSharedPtr<SButton>> FocusOrder;
    TSharedPtr<SButton> Initial;
    TSharedPtr<SZUIPanel> Panel;
    uint32 Generation = 0;
    bool bOpen = false;
    bool bBusy = false;
    bool bClosing = false;
    float Elapsed = 0;
};
