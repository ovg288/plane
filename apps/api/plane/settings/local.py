# Copyright (c) 2023-present Plandy Software, Inc. and contributors
# SPDX-License-Identifier: AGPL-3.0-only
# See the LICENSE file for details.

"""Development settings"""

import os

from .common import *  # noqa

DEBUG = os.environ.get("DEBUG", "1") == "1"

# Debug Toolbar settings (set DEBUG=0 to skip its per-request SQL/panel instrumentation)
if DEBUG:
    INSTALLED_APPS += ("debug_toolbar",)  # noqa
    MIDDLEWARE += ("debug_toolbar.middleware.DebugToolbarMiddleware",)  # noqa

    DEBUG_TOOLBAR_PATCH_SETTINGS = False

# Only show emails in console don't send it to smtp
EMAIL_BACKEND = os.environ.get("EMAIL_BACKEND", "django.core.mail.backends.console.EmailBackend")

CACHES = {
    "default": {
        "BACKEND": "django_redis.cache.RedisCache",
        "LOCATION": REDIS_URL,  # noqa
        "OPTIONS": {"CLIENT_CLASS": "django_redis.client.DefaultClient"},
    }
}

INTERNAL_IPS = ("127.0.0.1",)

MEDIA_URL = "/uploads/"
MEDIA_ROOT = os.path.join(BASE_DIR, "uploads")  # noqa

LOG_DIR = os.path.join(BASE_DIR, "logs")  # noqa

os.makedirs(LOG_DIR, exist_ok=True)

LOGGING = {
    "version": 1,
    "disable_existing_loggers": True,
    "formatters": {
        "verbose": {
            "format": "{levelname} {asctime} {module} {process:d} {thread:d} {message}",
            "style": "{",
        },
        "json": {
            "()": "pythonjsonlogger.json.JsonFormatter",
            "fmt": "%(levelname)s %(asctime)s %(module)s %(name)s %(message)s",
        },
    },
    "handlers": {
        "console": {
            "level": "DEBUG",
            "class": "logging.StreamHandler",
            "formatter": "json",
        }
    },
    "loggers": {
        "plandy.api.request": {
            "level": "INFO",
            "handlers": ["console"],
            "propagate": False,
        },
        "plandy.api": {"level": "INFO", "handlers": ["console"], "propagate": False},
        "plandy.worker": {"level": "INFO", "handlers": ["console"], "propagate": False},
        "plandy.exception": {
            "level": "ERROR",
            "handlers": ["console"],
            "propagate": False,
        },
        "plandy.external": {
            "level": "INFO",
            "handlers": ["console"],
            "propagate": False,
        },
        "plandy.authentication": {
            "level": "INFO",
            "handlers": ["console"],
            "propagate": False,
        },
        "plandy.migrations": {
            "level": "INFO",
            "handlers": ["console"],
            "propagate": False,
        },
    },
}
