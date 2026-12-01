package handlers

import (
	"pg-blog/backend/internal/cache"
	"pg-blog/backend/internal/middleware"
	"pg-blog/backend/internal/storage"

	"github.com/jackc/pgx/v5/pgxpool"
	"github.com/microcosm-cc/bluemonday"
	"github.com/microcosm-cc/bluemonday/css"
)

type Handler struct {
	db     *pgxpool.Pool
	stats  *cache.Stats
	store  storage.Store
	auth   *middleware.Auth
	policy *bluemonday.Policy
}

func newContentPolicy() *bluemonday.Policy {
	policy := bluemonday.UGCPolicy()
	policy.AllowAttrs("class").Matching(bluemonday.SpaceSeparatedTokens).OnElements("pre", "code")
	// Rich text colors are serialized as <span style="color: ...">. Only the
	// color property is kept, and its value must be a valid CSS color, so
	// arbitrary inline styles (background images, positioning, ...) stay
	// blocked.
	policy.AllowAttrs("style").OnElements("span")
	policy.AllowStyles("color").MatchingHandler(css.ColorHandler).OnElements("span")
	return policy
}

func New(db *pgxpool.Pool, stats *cache.Stats, store storage.Store, auth *middleware.Auth) *Handler {
	return &Handler{db: db, stats: stats, store: store, auth: auth, policy: newContentPolicy()}
}
