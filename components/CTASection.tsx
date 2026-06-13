import { ButtonLink } from "./ButtonLink";

type CTASectionProps = {
  title?: string;
  text?: string;
  buttonText?: string;
};

export function CTASection({
  title = "Tell us your target market and sales channel.",
  text = "We will help you match suitable smart home products with practical product options, packaging support, and sample follow-up.",
  buttonText = "Tell Us Your Market"
}: CTASectionProps) {
  return (
    <section className="bg-blue-700 py-16 text-white">
      <div className="container flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold">{title}</h2>
          <p className="mt-4 leading-8 text-blue-50">{text}</p>
        </div>
        <ButtonLink href="/contact" variant="secondary">{buttonText}</ButtonLink>
      </div>
    </section>
  );
}
