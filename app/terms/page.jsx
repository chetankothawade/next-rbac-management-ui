import Link from "next/link";

export const metadata = {
  title: "Terms & Conditions | NACK",
};

export default function TermsPage() {
  return (
    <div className="min-vh-100 d-flex align-items-center bg-light py-5">
      <div className="container" style={{ maxWidth: "760px" }}>
        <div className="card border-0 shadow-sm rounded-4 p-4 p-md-5">
          <h1 className="h3 fw-bold mb-3">Terms &amp; Conditions</h1>
          <p className="text-muted">
            By registering and using this platform, you agree to abide by your
            organization&apos;s access policies, confidentiality guidelines, and
            applicable security requirements.
          </p>
          <p className="text-muted mb-4">
            Accounts are subject to administrator approval and role-based access
            controls. Unauthorized use or sharing of credentials is prohibited.
          </p>
          <div>
            <Link href="/login" className="btn btn-primary me-2">
              Admin Sign In
            </Link>
            <Link href="/client/login" className="btn btn-outline-primary">
              Client Sign In
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
