import logging
import sys
from datetime import datetime
from config.settings import settings


def setup_logging():
    """Configure application logging"""
    # Create logger
    logger = logging.getLogger("todo_backend")
    logger.setLevel(getattr(logging, settings.log_level.upper()))

    # Create console handler
    console_handler = logging.StreamHandler(sys.stdout)
    console_handler.setLevel(getattr(logging, settings.log_level.upper()))

    # Create formatter
    formatter = logging.Formatter(
        '%(asctime)s - %(name)s - %(levelname)s - %(message)s'
    )
    console_handler.setFormatter(formatter)

    # Add handler to logger
    if not logger.handlers:
        logger.addHandler(console_handler)

    return logger


# Initialize logger
logger = setup_logging()