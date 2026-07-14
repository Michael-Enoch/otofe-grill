import { Toaster as Sonner, type ToasterProps } from "sonner";

export function Toaster({ ...props }: ToasterProps) {
  return (
    <Sonner
      closeButton
      position="top-center"
      richColors={false}
      toastOptions={{
        classNames: {
          toast:
            "border-[#C58B42]/45 bg-[#12100E] text-[#F7EFE4] shadow-[0_18px_50px_rgba(18,16,14,0.22)]",
          title: "font-body text-sm text-[#F7EFE4]",
          description: "font-body text-xs text-[#C8B9A7]",
          actionButton:
            "bg-[#C58B42] px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-[#12100E]",
          closeButton: "border-[#C58B42]/45 bg-[#12100E] text-[#F7EFE4]",
        },
      }}
      {...props}
    />
  );
}
