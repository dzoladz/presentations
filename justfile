#
# VARS
node_version := '26'

upgrade:
    pnpm self-update

#[group('install')]

# ensures project dependencies are met
dependencies:
    @if ! which pnpm >/dev/null 2>&1; then \
      curl -fsSL https://get.pnpm.io | sh - && echo "installed pnpm"; \
    else \
      echo "pnpm already available"; \
    fi
    @if ! which mise >/dev/null 2>&1; then \
      curl -fsSL https://mise.run | sh && echo "installed mise"; \
    else \
      echo "mise already available"; \
    fi

# bootstraps the project
install:
    mise use node@{{ node_version }}
    pnpm install

run:
    @cd dist; \
    pnpm serve

build:
    node tools/build.mjs

new:
    @cd presentations; \
    pnpm create slidev;
