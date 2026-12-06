FROM golang:1.27.4-alpine3.24 AS build

ARG PB_VERSION=0.22.57

ENV CGO_ENABLED=0 GOBIN=/out

RUN go install -trimpath -ldflags="-s -w -X github.com/pocketbase/pocketbase.Version=${PB_VERSION}" github.com/pocketbase/pocketbase/examples/base@v${PB_VERSION}

FROM alpine:3.25.0

RUN apk upgrade --no-cache && apk add --no-cache ca-certificates

COPY --from=build /out/base /pb/pocketbase
COPY ./pb_migrations /pb/pb_migrations
COPY ./pb_hooks /pb/pb_hooks

EXPOSE 8090

CMD ["/pb/pocketbase", "serve", "--http=0.0.0.0:8090"]
