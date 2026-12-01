package handlers

import (
	"strings"
	"testing"
)

func TestContentPolicyRemovesScript(t *testing.T) {
	policy := newContentPolicy()
	clean := policy.Sanitize(`<p>ok</p><script>alert(1)</script>`)
	if clean != "<p>ok</p>" {
		t.Fatalf("unexpected sanitized html: %s", clean)
	}
}

func TestContentPolicyKeepsTextColors(t *testing.T) {
	policy := newContentPolicy()
	clean := policy.Sanitize(`<p><span style="color: #e03131">红色</span>文字</p>`)
	want := `<p><span style="color: #e03131">红色</span>文字</p>`
	if clean != want {
		t.Fatalf("unexpected sanitized html: %s", clean)
	}
}

func TestContentPolicyRemovesUnsafeStyles(t *testing.T) {
	policy := newContentPolicy()
	clean := policy.Sanitize(`<span style="background-image: url(javascript:alert(1)); color: red">x</span>`)
	if strings.Contains(clean, "background-image") || strings.Contains(clean, "javascript") {
		t.Fatalf("unsafe style survived sanitizing: %s", clean)
	}
	if !strings.Contains(clean, "color: red") {
		t.Fatalf("safe color style was removed: %s", clean)
	}
}
