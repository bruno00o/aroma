FROM golang:1.27.4-alpine3.24 AS build

ARG PB_VERSION=0.22.57

RUN apk add --no-cache git

WORKDIR /src

RUN git clone --depth 1 --branch v${PB_VERSION} https://github.com/pocketbase/pocketbase.git . \
    && go get golang.org/x/net@v0.63.0 google.golang.org/grpc@v1.85.0 \
    && go mod tidy \
    && CGO_ENABLED=0 go build -trimpath -ldflags="-s -w -X github.com/pocketbase/pocketbase.Version=${PB_VERSION}" -o /out/pocketbase ./examples/base

FROM alpine:3.25.0

RUN apk upgrade --no-cache && apk add --no-cache ca-certificates

COPY --from=build /out/pocketbase /pb/pocketbase
COPY ./pb_migrations /pb/pb_migrations
COPY ./pb_hooks /pb/pb_hooks

EXPOSE 8090

CMD ["/pb/pocketbase", "serve", "--http=0.0.0.0:8090"]
