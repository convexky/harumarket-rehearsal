export const CUSTOMER_CENTER_PHONE = "1588-0000";
export const CUSTOMER_CENTER_HOURS = "평일 10:00~18:00";

export default function SiteFooter() {
  return (
    <footer className="border-t border-zinc-200 bg-zinc-50">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-1 px-6 py-8 text-sm text-zinc-600">
        <p className="font-semibold text-zinc-800">고객센터</p>
        <p>
          전화{" "}
          <a
            href={`tel:${CUSTOMER_CENTER_PHONE}`}
            className="font-medium text-zinc-900 underline-offset-2 hover:underline"
          >
            {CUSTOMER_CENTER_PHONE}
          </a>
        </p>
        <p>운영 시간 {CUSTOMER_CENTER_HOURS}</p>
      </div>
    </footer>
  );
}
