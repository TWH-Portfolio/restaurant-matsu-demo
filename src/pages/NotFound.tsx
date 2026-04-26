import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <>
      <Helmet>
        <title>Page Not Found | Restaurant Matsu</title>
        <meta name="description" content="This page does not exist." />
      </Helmet>

      <main className="flex min-h-screen items-center justify-center px-6 pt-12">
        <div className="text-center max-w-md">
          <p className="section-label mb-4">404</p>
          <h1
            className="font-heading font-bold text-ink mb-4"
            style={{
              fontSize: "clamp(2rem, 1.2rem + 3vw, 3.5rem)",
              lineHeight: 0.95,
              letterSpacing: "-0.03em",
            }}
          >
            Page not found.
          </h1>
          <p className="text-muted mb-8 leading-relaxed">
            The page you are looking for does not exist or has been moved. Head
            back home and start from there.
          </p>
          <Link
            to="/"
            className="btn-outline"
            style={{ textDecoration: "none" }}
          >
            <ArrowLeft size={14} />
            Back to Home
          </Link>
        </div>
      </main>
    </>
  );
}
