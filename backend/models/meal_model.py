from typing import Dict, Any, Optional, List
from bson import ObjectId
from ..database import get_collection


COLLECTION_NAME = "meals"


def create_meal(data: Dict[str, Any]) -> str:
    doc = {
        "meal_name": data.get("meal_name"),
        "chef_id": data.get("chef_id"),  # string id
        "ingredients": data.get("ingredients", []),
        "nutrition_info": data.get("nutrition_info", {}),
        "price": data.get("price", 0),
        "photo": data.get("photo"),
    }
    result = get_collection(COLLECTION_NAME).insert_one(doc)
    return str(result.inserted_id)


def get_meal_by_id(meal_id: str) -> Optional[Dict[str, Any]]:
    return get_collection(COLLECTION_NAME).find_one({"_id": ObjectId(meal_id)})


def list_meals(limit: int = 100) -> List[Dict[str, Any]]:
    return list(get_collection(COLLECTION_NAME).find().limit(limit))


def update_meal(meal_id: str, updates: Dict[str, Any]) -> int:
    result = get_collection(COLLECTION_NAME).update_one(
        {"_id": ObjectId(meal_id)}, {"$set": updates}
    )
    return result.modified_count


def delete_meal(meal_id: str) -> int:
    result = get_collection(COLLECTION_NAME).delete_one({"_id": ObjectId(meal_id)})
    return result.deleted_count


