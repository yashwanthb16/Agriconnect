import { Tractor } from "lucide-react";
import ServicesSection from "../../components/Services/ServicesSection";
import "../Home/Home.css";

function Services() {
  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="page-banner__eyebrow">
            <Tractor size={16} />
            Machinery, Storage &amp; Logistics
          </span>
          <h1 className="page-banner__title">Agricultural Services</h1>
          <p className="page-banner__subtitle">
            Explore farm equipment rentals, cold storage capacity, transport
            vehicles, peer machinery sharing, and crop insurance guidance.
          </p>
        </div>
      </section>

      <ServicesSection enableFilter />
    </>
  );
}

export default Services;
