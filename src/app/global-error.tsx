"use client";

import { useEffect } from "react";
import Link from "next/link";

interface GlobalErrorProps {
  error: unknown;
  retry: () => void;
}

export default function GlobalError({ error, retry }: GlobalErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  const digest =
    error instanceof Error && "digest" in error && typeof error.digest === "string"
      ? error.digest
      : null;

  return (
    <html lang="ar" dir="rtl">
      <head>
        <title>Onyx Detailing — حدث خطأ غير متوقع</title>
      </head>
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#080A0D",
          color: "#F2F5F7",
          fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
          padding: "24px",
        }}
      >
        <main
          style={{
            maxWidth: "520px",
            width: "100%",
            textAlign: "center",
            backgroundColor: "#0F1318",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: "24px",
            padding: "40px 28px",
            boxShadow: "0 24px 60px rgba(0,0,0,0.65)",
          }}
        >
          <p
            style={{
              margin: "0 0 12px",
              fontSize: "12px",
              fontWeight: 700,
              letterSpacing: "0.08em",
              color: "#FB7185",
            }}
          >
            ONYX DETAILING · SYSTEM ERROR
          </p>
          <h1 style={{ margin: "0 0 12px", fontSize: "28px", fontWeight: 700 }}>
            حدث خطأ غير متوقع
          </h1>
          <p
            style={{
              margin: "0 0 24px",
              fontSize: "15px",
              lineHeight: 1.7,
              color: "#98A2AE",
            }}
          >
            نعتذر عن هذا الخلل المؤقت. يمكنك إعادة المحاولة الآن أو العودة إلى
            الصفحة الرئيسية.
          </p>

          {digest && (
            <p
              style={{
                margin: "0 0 24px",
                fontSize: "12px",
                color: "#98A2AE",
                fontFamily: "monospace",
              }}
            >
              Ref: {digest}
            </p>
          )}

          <div
            style={{
              display: "flex",
              gap: "12px",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <button
              type="button"
              onClick={() => retry()}
              style={{
                padding: "12px 24px",
                borderRadius: "12px",
                border: "none",
                backgroundColor: "#22D3EE",
                color: "#061217",
                fontWeight: 700,
                fontSize: "14px",
                cursor: "pointer",
              }}
            >
              إعادة المحاولة / Try Again
            </button>
            <Link
              href="/"
              style={{
                padding: "12px 24px",
                borderRadius: "12px",
                border: "1px solid rgba(255,255,255,0.16)",
                backgroundColor: "rgba(255,255,255,0.04)",
                color: "#F2F5F7",
                fontWeight: 600,
                fontSize: "14px",
                textDecoration: "none",
              }}
            >
              الرئيسية / Home
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
