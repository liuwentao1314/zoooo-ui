#pragma once

#include "CoreMinimal.h"
#include "Subsystems/WorldSubsystem.h"
#include "ZUIScriptSubsystem.generated.h"

namespace puerts { class FJsEnv; }
class SBox;
class SZUIConfirmation;
class UGameViewportClient;

DECLARE_DYNAMIC_MULTICAST_DELEGATE_OneParam(FZUIScriptEvent, const FString&, EventName);

/** Each playing world owns its own module cache, callbacks and Slate tree. */
UCLASS()
class UZUIScriptSubsystem final : public UWorldSubsystem
{
    GENERATED_BODY()

public:
    virtual void OnWorldBeginPlay(UWorld& World) override;
    virtual void OnWorldEndPlay(UWorld& World) override;
    virtual void Deinitialize() override;

    UPROPERTY(Transient)
    FZUIScriptEvent Events;

    UFUNCTION()
    bool Present(const FString& Title, bool bGlass, const FString& Text, const FString& Role, bool bFocus);
    UFUNCTION()
    void HideSurface();
    UFUNCTION()
    bool OpenDialog(const FString& Title, bool bGlass, const FString& Cancel, const FString& Confirm, bool bDanger);
    UFUNCTION()
    void CloseDialog();
    UFUNCTION()
    void SetPending(bool bValue);
    UFUNCTION()
    void SetCursorVisible(bool bValue);

private:
    void Start();
    void Stop();
    void Emit(FString EventName);
    void Released();

    TSharedPtr<puerts::FJsEnv> Env;
    TWeakObjectPtr<UGameViewportClient> Viewport;
    TWeakObjectPtr<APlayerController> CursorOwner;
    bool bPreviousCursor = false;
    bool bRequestedCursor = false;
    TSharedPtr<SWidget> Root;
    TSharedPtr<SBox> BaseLayer;
    TSharedPtr<SBox> ModalLayer;
    TSharedPtr<SZUIConfirmation> Dialog;
    uint32 Revision = 0;
    FTimerHandle Startup;
};
