import { useEffect, useState } from "react";
import { business, navigationLinks } from "./config/business.js";
import Footer from "./components/layout/Footer.jsx";
import Header from "./components/layout/Header.jsx";
import StickyCallButton from "./components/layout/StickyCallButton.jsx";
import Button from "./components/ui/Button.jsx";
import Input from "./components/ui/Input.jsx";
import Modal from "./components/ui/Modal.jsx";
import AuthWorkspace from "./workspaces/AuthWorkspace.jsx";

function App() {
  const [isBusinessDetailsOpen, setIsBusinessDetailsOpen] = useState(false);
  const [route, setRoute] = useState(window.location.hash || "#overview");
  const [auth, setAuth] = useState(null);

  useEffect(() => {
    function syncRoute() {
      setRoute(window.location.hash || "#overview");
    }

    window.addEventListener("hashchange", syncRoute);
    return () => window.removeEventListener("hashchange", syncRoute);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header
        activeRoute={route}
        brandName={business.brandName}
        ctaHref="#account"
        ctaLabel="Sign in"
        navigationLinks={[
          ...navigationLinks,
          { label: "User panel", href: "#account" },
          { label: "Web admin", href: "#admin" },
        ]}
      />

      {route === "#account" || route === "#admin" ? (
        <AuthWorkspace
          auth={auth}
          isAdmin={route === "#admin"}
          onAuthenticate={setAuth}
          onLogout={() => setAuth(null)}
        />
      ) : (
        <>
      <main
        className="mx-auto max-w-7xl px-5 py-14 pb-28 sm:px-8 sm:py-20 lg:px-12"
        id="overview"
      >
        <section aria-labelledby="page-title" className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-sky-700">
            {business.legalName} · {business.location}
          </p>
          <h1
            className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl"
            id="page-title"
          >
            HVAC parts for Australian trade professionals
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
            {business.description}
          </p>
        </section>

        <section
          aria-labelledby="contact-title"
          className="mt-12 scroll-mt-24"
          id="contact"
        >
          <h2
            className="text-lg font-semibold text-slate-950"
            id="contact-title"
          >
            Contact AirVault
          </h2>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <Input
                autoComplete="email"
                helperText="For licensed Australian trade enquiries."
                label="Business email"
                name="email"
                placeholder="name@business.com"
                type="email"
              />
            </div>
            <div className="flex flex-col items-start justify-center rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <p className="text-sm leading-6 text-slate-600">
                View the registered business details for AirVault.
              </p>
              <Button
                className="mt-4"
                onClick={() => setIsBusinessDetailsOpen(true)}
              >
                View business details
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer
        abn={business.abn}
        brandName={business.brandName}
        businessDescription={business.description}
        businessName={business.legalName}
        email={business.email}
        location={business.location}
        navigationLinks={navigationLinks}
        phoneNumber={business.phoneNumber}
      />

      <StickyCallButton
        brandName={business.brandName}
        onUnavailableClick={() => setIsBusinessDetailsOpen(true)}
        phoneNumber={business.phoneNumber}
      />

      <Modal
        description={business.description}
        isOpen={isBusinessDetailsOpen}
        onClose={() => setIsBusinessDetailsOpen(false)}
        title="Business details"
      >
        <dl className="space-y-3 text-sm">
          <div>
            <dt className="font-medium text-slate-900">Business</dt>
            <dd className="mt-1 text-slate-600">{business.legalName}</dd>
          </div>
          <div>
            <dt className="font-medium text-slate-900">Location</dt>
            <dd className="mt-1 text-slate-600">{business.location}</dd>
          </div>
          <div>
            <dt className="font-medium text-slate-900">ABN</dt>
            <dd className="mt-1 text-slate-600">{business.abn}</dd>
          </div>
          {!business.phoneNumber && (
            <div>
              <dt className="font-medium text-slate-900">Phone</dt>
              <dd className="mt-1 text-slate-600">
                Phone contact details have not been supplied.
              </dd>
            </div>
          )}
        </dl>
      </Modal>
        </>
      )}
    </div>
  );
}

export default App;
