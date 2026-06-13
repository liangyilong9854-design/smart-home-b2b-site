export function ContactForm() {
  return (
    <form className="grid gap-4 rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      {/* Connect this form later to Formspree, Tally, or a Vercel Serverless Function. */}
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Name" name="name" />
        <Field label="Email" name="email" type="email" />
        <Field label="WhatsApp" name="whatsapp" />
        <Field label="Country" name="country" />
      </div>
      <Select label="Company Type" name="companyType" options={["Importer", "Distributor", "Wholesaler", "Brand Owner", "Contractor", "Project Buyer", "Smart Home Solution Provider", "Other"]} />
      <Field label="Product Interest" name="productInterest" />
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Target Market" name="targetMarket" />
        <Select label="Sales Channel" name="salesChannel" options={["Retail stores", "Online store", "Distribution", "Project business", "Installation service", "Brand business", "Other"]} />
      </div>
      <Field label="Estimated Quantity" name="estimatedQuantity" />
      <label className="grid gap-2 text-sm font-semibold text-slate-800">
        Message
        <textarea name="message" rows={6} className="focus-ring rounded-md border border-slate-300 px-3 py-3 font-normal" />
      </label>
      <button type="button" className="focus-ring rounded-md bg-blue-700 px-5 py-3 text-sm font-bold text-white hover:bg-blue-800">
        Submit Inquiry
      </button>
    </form>
  );
}

function Field({ label, name, type = "text" }: { label: string; name: string; type?: string }) {
  return (
    <label className="grid gap-2 text-sm font-semibold text-slate-800">
      {label}
      <input type={type} name={name} className="focus-ring rounded-md border border-slate-300 px-3 py-3 font-normal" />
    </label>
  );
}

function Select({ label, name, options }: { label: string; name: string; options: string[] }) {
  return (
    <label className="grid gap-2 text-sm font-semibold text-slate-800">
      {label}
      <select name={name} className="focus-ring rounded-md border border-slate-300 px-3 py-3 font-normal">
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}
