from fastapi import FastAPI

from app.config import Settings
from app.routes import router
from fastapi.staticfiles import StaticFiles

import subprocess
from contextlib import asynccontextmanager

from app.config import Settings
from app.routes import router

settings = Settings()

@asynccontextmanager
async def lifespan(app: FastAPI):
    """Context manager for FastAPI app. It will run all code before `yield`
    on app startup, and will run code after `yeld` on app shutdown.
    """

    try:
        subprocess.run([
            "tailwindcss",
            "-i",
            "./app/static/src/tw.css",
            "-o",
            "./app/static/css/main.css",
            "--minify"
        ])
    except Exception as e:
        print(f"Error running tailwindcss: {e}")

    yield
    
def get_app() -> FastAPI:
    """Create a FastAPI app with the specified settings."""

    app = FastAPI(**settings.fastapi_kwargs, lifespan=lifespan)

    app.include_router(router)

    return app

app = get_app()
app.mount("/static", StaticFiles(directory="app/static"), name="static")

if __name__ == "__main__":
    import uvicorn

    uvicorn.run(app, host="127.0.0.1", port=8000)
