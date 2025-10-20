from typing import Dict, Any, Optional, List
from bson import ObjectId
from ..database import get_collection


COLLECTION_NAME = "chefs"


def create_chef(data: Dict[str, Any]) -> str:
    doc = {
        "name": data.get("name"),
        "kitchen_photo": data.get("kitchen_photo"),
        "menu_list": data.get("menu_list", []),
        "hygiene_score": data.get("hygiene_score", 0),
        "created_at": data.get("created_at"),
    }
    result = get_collection(COLLECTION_NAME).insert_one(doc)
    return str(result.inserted_id)


def get_chef_by_id(chef_id: str) -> Optional[Dict[str, Any]]:
    return get_collection(COLLECTION_NAME).find_one({"_id": ObjectId(chef_id)})


def list_chefs(limit: int = 50) -> List[Dict[str, Any]]:
    return list(get_collection(COLLECTION_NAME).find().limit(limit))


def update_chef(chef_id: str, updates: Dict[str, Any]) -> int:
    result = get_collection(COLLECTION_NAME).update_one(
        {"_id": ObjectId(chef_id)}, {"$set": updates}
    )
    return result.modified_count


def delete_chef(chef_id: str) -> int:
    result = get_collection(COLLECTION_NAME).delete_one({"_id": ObjectId(chef_id)})
    return result.deleted_count


