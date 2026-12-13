import Link from "next/link";

export default function RootNotFound() {
  return (
    <html lang="ar" dir="rtl">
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
            maxWidth: "500px",
            width: "100%",
            textAlign: "center",
            backgroundColor: "#0F1318",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: "24px",
            padding: "44px 28px",
            boxShadow: "0 24px 60px rgba(0,0,0,0.65)",
          }}
        >
          <p
            style={{
              margin: 0,
              fontSize: "76px",
              fontWeight: 800,
              lineHeight: 1,
              color: "#22D3EE",
            }}
          >
            404
          </p>
          <h1 style={{ margin: "16px 0 10px", fontSize: "26px", fontWeight: 700 }}>
            الصفحة غير موجودة · Page Not Found
          </h1>
          <p
            style={{
              margin: "0 0 28px",
              fontSize: "15px",
              lineHeight: 1.7,
              color: "#98A2AE",
            }}
          >
            الرابط الذي تحاول الوصول إليه غير موجود. يمكنك العودة إلى الصفحة
            الرئيسية.
          </p>
          <Link
            href="/ar"
            style={{
              display: "inline-block",
              padding: "12px 28px",
              borderRadius: "12px",
              backgroundColor: "#22D3EE",
              color: "#061217",
              fontWeight: 700,
              fontSize: "14px",
              textDecoration: "none",
            }}
          >
            العودة للرئيسية / Return Home
          </Link>
        </main>
      </body>
    </html>
  );
}
