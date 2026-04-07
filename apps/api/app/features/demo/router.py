"""데모 세션 API — 프리셋 강아지 데이터로 8시간 TTL 세션 제공."""

from fastapi import APIRouter

router = APIRouter(prefix="/demo", tags=["demo"])

# 프리셋 강아지 데이터 (DB 없이 사용 가능한 하드코딩 데이터)
PRESET_DOG = {
    "id": "demo-dog-001",
    "name": "루나",
    "breed": "골든 리트리버",
    "birth_date": "2023-03-15",
    "sex": "FEMALE",
    "profile_image_url": None,
}


@router.get("/preset")
async def get_demo_preset():
    """데모용 프리셋 강아지 데이터 반환."""
    return {
        "dog": PRESET_DOG,
        "ttl_hours": 8,
        "message": "데모 세션이 시작되었습니다. 8시간 후 자동 만료됩니다.",
    }
