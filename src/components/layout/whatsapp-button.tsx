import { useTranslations } from "next-intl";

const WHATSAPP_NUMBER = "963938058024";

export function WhatsAppButton() {
  const t = useTranslations("whatsapp");

  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("label")}
      className="fixed right-6 bottom-6 z-40 flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-95"
    >
      <svg
        viewBox="0 0 24 24"
        className="size-7"
        fill="currentColor"
        aria-hidden
      >
        <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86.173.087.274.072.376-.043.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564c.173.087.289.13.332.202.043.072.043.419-.101.824zm-3.423-13.416c-5.446 0-9.868 4.422-9.87 9.868-.001 1.739.454 3.44 1.322 4.938l-1.405 5.132 5.256-1.379c1.444.788 3.07 1.204 4.694 1.205h.004c5.445 0 9.868-4.422 9.87-9.868.002-2.637-1.026-5.117-2.891-6.983-1.866-1.866-4.346-2.913-6.98-2.913z" />
      </svg>
    </a>
  );
}
