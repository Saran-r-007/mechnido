import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import Icon from "./Icon";
import { validateEnquiry } from "../utils/validation";
import { submitEnquiry } from "../services/enquiryService";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { company, whatsappLink, mailtoLink } from "../data/site";

const productOptions = [
  "MECHNIDO E-Loader",
  "Precision components & machining",
  "Seed edu-tech platform",
  "General enquiry",
];

export default function EnquiryForm({ type = "contact", presetProduct = "", onClose }) {
  const isBooking = type === "booking";
  const [values, setValues] = useState({
    name: "",
    phone: "",
    product: presetProduct || (isBooking ? "MECHNIDO E-Loader" : ""),
    description: "",
    _gotcha: "",
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [feedback, setFeedback] = useState("");
  const formRef = useRef(null);
  const successRef = useRef(null);
  const alertRef = useRef(null);
  const submittingRef = useRef(false);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    setValues((current) => ({
      ...current,
      product: presetProduct || (isBooking ? "MECHNIDO E-Loader" : current.product),
    }));
  }, [presetProduct, isBooking]);

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
    if (status === "error") alertRef.current?.focus();
  }, [status]);

  useLayoutEffect(() => {
    const form = formRef.current;
    if (!form || reduced) return undefined;
    const context = gsap.context(() => {
      gsap.fromTo(
        form.querySelectorAll(".field, .enquiry-form__actions, .enquiry-form__direct"),
        { autoAlpha: 0, y: 12 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.045,
          ease: "power2.out",
          delay: 0.04,
          clearProps: "transform,visibility,opacity",
        }
      );
    }, form);
    return () => context.revert();
  }, [reduced]);

  const update = (field) => (event) => {
    setValues((current) => ({ ...current, [field]: event.target.value }));
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
    if (status === "error") {
      setStatus("idle");
      setFeedback("");
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submittingRef.current) return;
    const nextErrors = validateEnquiry(values, { requireProduct: isBooking });
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      const firstKey = Object.keys(nextErrors)[0];
      document.getElementById(`${type}-${firstKey}`)?.focus();
      return;
    }

    submittingRef.current = true;
    setStatus("submitting");
    setFeedback("");
    try {
      await submitEnquiry(type, {
        name: values.name.trim(),
        phone: values.phone.trim(),
        product: isBooking ? values.product : undefined,
        description: values.description.trim(),
        _gotcha: values._gotcha,
      });
      setStatus("success");
    } catch (error) {
      setStatus("error");
      setFeedback(error.message || "Something went wrong. Please try again.");
    } finally {
      submittingRef.current = false;
    }
  };

  if (status === "success") {
    return (
      <div ref={successRef} className="form-success" role="status" aria-live="polite" tabIndex={-1}>
        <span className="form-success__icon">
          <Icon name="check" size={26} />
        </span>
        <p className="eyebrow">Enquiry received</p>
        <h3>{isBooking ? "Your interest is noted." : "Thank you. We'll be in touch."}</h3>
        <p>The MECHNIDO team will follow up using the contact number you provided.</p>
        <div className="form-success__actions">
          <a className="btn btn--dark btn--md" href={whatsappLink()} target="_blank" rel="noreferrer">
            <span className="btn__label">Continue on WhatsApp</span>
            <span className="btn__icon">
              <Icon name="whatsapp" size={16} />
            </span>
          </a>
          {onClose ? (
            <button type="button" className="btn btn--outline btn--md" onClick={onClose}>
              <span className="btn__label">Close</span>
            </button>
          ) : null}
        </div>
      </div>
    );
  }

  const fallbackBody = `Hello MECHNIDO,%0D%0A%0D%0AName: ${encodeURIComponent(
    values.name
  )}%0D%0AContact number: ${encodeURIComponent(values.phone)}${
    isBooking ? `%0D%0AProduct: ${encodeURIComponent(values.product)}` : ""
  }%0D%0A%0D%0A${encodeURIComponent(values.description)}`;

  return (
    <form ref={formRef} className={`enquiry-form enquiry-form--${type}`} onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <div className={`field ${errors.name ? "has-error" : ""}`.trim()}>
          <label htmlFor={`${type}-name`}>Name</label>
          <input
            id={`${type}-name`}
            name="name"
            type="text"
            autoComplete="name"
            required
            value={values.name}
            onChange={update("name")}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${type}-name-error` : undefined}
            placeholder="Enter your name"
          />
          {errors.name ? (
            <span id={`${type}-name-error`} className="field__error">
              {errors.name}
            </span>
          ) : null}
        </div>

        <div className={`field ${errors.phone ? "has-error" : ""}`.trim()}>
          <label htmlFor={`${type}-phone`}>Phone Number</label>
          <input
            id={`${type}-phone`}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            value={values.phone}
            onChange={update("phone")}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? `${type}-phone-error` : undefined}
            placeholder="Enter phone number"
          />
          {errors.phone ? (
            <span id={`${type}-phone-error`} className="field__error">
              {errors.phone}
            </span>
          ) : null}
        </div>
      </div>

      {isBooking ? (
        <div className={`field ${errors.product ? "has-error" : ""}`.trim()}>
          <label htmlFor={`${type}-product`}>Product</label>
          <div className="select-wrap">
            <select
              id={`${type}-product`}
              name="product"
              required
              value={values.product}
              onChange={update("product")}
              aria-invalid={Boolean(errors.product)}
              aria-describedby={errors.product ? `${type}-product-error` : undefined}
            >
              <option value="">Select a product</option>
              {productOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <Icon name="chevronDown" size={16} />
          </div>
          {errors.product ? (
            <span id={`${type}-product-error`} className="field__error">
              {errors.product}
            </span>
          ) : null}
        </div>
      ) : null}

      <div className={`field ${errors.description ? "has-error" : ""}`.trim()}>
        <label htmlFor={`${type}-description`}>Message</label>
        <textarea
          id={`${type}-description`}
          name="description"
          rows="4"
          required
          value={values.description}
          onChange={update("description")}
          aria-invalid={Boolean(errors.description)}
          aria-describedby={errors.description ? `${type}-description-error` : undefined}
          placeholder="Tell us how we can help..."
        />
        {errors.description ? (
          <span id={`${type}-description-error`} className="field__error">
            {errors.description}
          </span>
        ) : null}
      </div>

      <div className="honeypot" aria-hidden="true">
        <label htmlFor={`${type}-company`}>Company</label>
        <input
          id={`${type}-company`}
          name="_gotcha"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values._gotcha}
          onChange={update("_gotcha")}
        />
      </div>

      {status === "error" ? (
        <div ref={alertRef} className="form-alert" role="alert" aria-live="assertive" tabIndex={-1}>
          <Icon name="alert" size={18} />
          <div>
            <strong>Enquiry not sent.</strong>
            <p>{feedback}</p>
            <div className="form-alert__links">
              <a
                href={`mailto:${company.email}?subject=${encodeURIComponent(
                  "Website enquiry — MECHNIDO"
                )}&body=${fallbackBody}`}
              >
                Email us
              </a>
              <a href={whatsappLink()} target="_blank" rel="noreferrer">
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      ) : null}

      <div className="enquiry-form__actions">
        <p className="enquiry-form__note">
          Your details are only used to respond.{" "}
          <a href="https://www.mechnido.com/privacy-policy" target="_blank" rel="noreferrer">
            Privacy policy
          </a>
        </p>
        <button
          type="submit"
          className="btn btn--dark btn--lg enquiry-form__submit"
          disabled={status === "submitting"}
        >
          <span className="btn__label">{status === "submitting" ? "Sending…" : "Send Enquiry"}</span>
          <span className="btn__icon">
            {status === "submitting" ? <span className="spinner" /> : <Icon name="arrowUpRight" size={16} />}
          </span>
        </button>
      </div>

      <div className="enquiry-form__direct">
        <a href={mailtoLink()}>
          <Icon name="mail" size={14} />
          {company.email}
        </a>
        <span className="enquiry-form__direct-divider" aria-hidden="true" />
        <a href={whatsappLink()} target="_blank" rel="noreferrer">
          <Icon name="whatsapp" size={14} />
          WhatsApp
        </a>
      </div>
    </form>
  );
}
