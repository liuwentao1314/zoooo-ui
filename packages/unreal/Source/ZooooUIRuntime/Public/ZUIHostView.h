#pragma once

#include "CoreMinimal.h"
#include "UObject/Object.h"
#include "ZUIHostView.generated.h"

class SWidget;
class UGameViewportClient;
class UMaterialInstanceDynamic;
class UFont;

/** The owner holds a strong UObject reference until unmount. All operations run on the game thread. */
UCLASS()
class ZOOOOUIRUNTIME_API UZUIHostView final : public UObject
{
    GENERATED_BODY()

public:
    bool Mount(UGameViewportClient* Target, int32 InSerial);
    void Unmount();
    bool HasLayout() const;
    TWeakPtr<SWidget> GetRoot() const { return Root; }
    virtual void BeginDestroy() override;

    UFUNCTION()
    int32 GetSerial() const { return Serial; }

    UFUNCTION()
    void ApplyHost(int32 InSerial, const FString& Heading, const FString& Caption, const FString& Accent);

private:
    TWeakObjectPtr<UGameViewportClient> Viewport;
    TSharedPtr<SWidget> Root;
    UPROPERTY(Transient)
    TObjectPtr<UFont> Font;
    UPROPERTY(Transient)
    TObjectPtr<UMaterialInstanceDynamic> Material;
    int32 Serial = 0;
    bool bConfiguring = false;
};
