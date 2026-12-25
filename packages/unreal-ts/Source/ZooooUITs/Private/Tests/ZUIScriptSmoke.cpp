// Runs only in the editor's explicitly requested offscreen sample verification.
#if WITH_EDITOR && WITH_DEV_AUTOMATION_TESTS
#include "Containers/Ticker.h"
#include "Framework/Application/SlateApplication.h"
#include "Input/HittestGrid.h"
#include "Layout/Children.h"
#include "Layout/WidgetPath.h"
#include "UnrealClient.h"
#include "Widgets/SWindow.h"
#include "Widgets/Text/STextBlock.h"

namespace
{
TSharedPtr<SWidget> FindLabel(const TSharedRef<SWidget>& Node, const FString& Text)
{
    if (!Node->GetVisibility().IsVisible()) return nullptr;
    if (Node->GetType() == TEXT("STextBlock") && StaticCastSharedRef<STextBlock>(Node)->GetText().ToString() == Text)
        return Node;
    FChildren* Children = Node->GetChildren();
    for (int32 I = 0; Children && I < Children->Num(); ++I)
        if (auto Result = FindLabel(Children->GetChildAt(I), Text)) return Result;
    return nullptr;
}

// Route a real down/up pair through the window's completed hit grid, without moving the OS cursor.
bool ClickLabel(const TSharedRef<SWidget>& Root, const FString& Label)
{
    const auto Target = FindLabel(Root, Label);
    auto& App = FSlateApplication::Get();
    const auto Window = App.FindWidgetWindow(Root);
    if (!Target || !Window) return false;
    const auto& Geometry = Target->GetCachedGeometry();
    const auto At = Geometry.LocalToAbsolute(Geometry.GetLocalSize() * .5f);
    FWidgetPath Path(Window->GetHittestGrid().GetBubblePath(At, 0.f, false));
    if (!Path.ContainsWidget(&Root.Get())) return false;
    // Offscreen Mac windows are not OS-active. Slate otherwise declines the button's capture request.
    const bool bOriginal = App.GetHandleDeviceInputWhenApplicationNotActive();
    App.SetHandleDeviceInputWhenApplicationNotActive(true);
    // Offscreen windows have no desktop hover. A touch uses geometry to verify release over the button.
    const FPointerEvent Down(0u, 0u, At, At, 1.f, true);
    const FPointerEvent Up(0u, 0u, At, At, 0.f, false);
    const auto Reply = App.RoutePointerDownEvent(Path, Down);
    const auto Captor = Reply.GetMouseCaptor();
    const bool bCaptured = Captor.IsValid() && Captor->HasMouseCapture();
    UE_LOG(LogTemp, Display, TEXT("ZUI_TS click captured=%d hovered=%d"), bCaptured, Captor && Captor->IsHovered());
    const bool bHandled = App.RoutePointerUpEvent(Path, Up).IsEventHandled();
    App.SetHandleDeviceInputWhenApplicationNotActive(bOriginal);
    return Reply.IsEventHandled() && bCaptured && bHandled;
}
}

void RunZUIScriptSmoke(TWeakPtr<SWidget> Tree)
{
    FString Id;
    FGuid Run;
    if (!FParse::Value(FCommandLine::Get(), TEXT("ZUIVerifyTS="), Id) || !FGuid::ParseExact(Id, EGuidFormats::Digits, Run)
        || !FParse::Param(FCommandLine::Get(), TEXT("RenderOffScreen"))) return;
    const FString Dir = FPaths::ConvertRelativePathToFull(FPaths::ProjectSavedDir() / TEXT("ZooooUI") / Id);
    FTSTicker::GetCoreTicker().AddTicker(FTickerDelegate::CreateLambda(
        [Tree, Dir, Step = 0](float) mutable {
            const auto Widget = Tree.Pin();
            if (!Widget) return false;
            if (FScreenshotRequest::IsScreenshotRequested()) return true;
            const auto Root = Widget.ToSharedRef();
            bool Good = true;
            switch (Step)
            {
            case 0:
                Good = FindLabel(Root, TEXT("Open Zoooo UI")).IsValid();
                FScreenshotRequest::RequestScreenshot(Dir / TEXT("button.png"), true, false);
                break;
            case 1: Good = ClickLabel(Root, TEXT("Open Zoooo UI")); break;
            case 2:
                Good = FindLabel(Root, TEXT("Show the TypeScript demo?")).IsValid();
                FScreenshotRequest::RequestScreenshot(Dir / TEXT("dialog.png"), true, false);
                break;
            case 3: Good = ClickLabel(Root, TEXT("Cancel")); break;
            case 4: Good = !FindLabel(Root, TEXT("Cancel")) && ClickLabel(Root, TEXT("Open Zoooo UI")); break;
            case 5: Good = ClickLabel(Root, TEXT("Continue")); break;
            case 6:
                Good = !FindLabel(Root, TEXT("Continue")) && FindLabel(Root, TEXT("Hello from TypeScript")).IsValid();
                FScreenshotRequest::RequestScreenshot(Dir / TEXT("panel.png"), true, false);
                break;
            case 7: Good = ClickLabel(Root, TEXT("Start again")); break;
            case 8: Good = !FindLabel(Root, TEXT("Start again")) && FindLabel(Root, TEXT("Open Zoooo UI")).IsValid(); break;
            }
            UE_LOG(LogTemp, Display, TEXT("ZUI_TS_STEP %d %s"), Step, Good ? TEXT("PASS") : TEXT("FAIL"));
            if (!Good || ++Step == 9)
            {
                FPlatformMisc::RequestExit(false);
                return false;
            }
            return true;
        }), .65f);
}
#endif
