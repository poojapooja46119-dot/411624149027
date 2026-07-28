from fastapi import APIRouter

router = APIRouter()

@router.get("/users")
def get_data():
    return "Get Daya"

@router.put("/users/put")
def put_data():
    return "Put Daya"

@router.post("/users/post")
def post_data():
    return "Post Daya"

@router.patch("/users/patch")
def patch_data():
    return "Patch Daya"

@router.delete("/users/delete")
def delete_data():
    return "Delete Daya"