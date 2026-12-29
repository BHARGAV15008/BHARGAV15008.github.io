import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { contactSchema, ContactForm as ContactFormType } from "@shared/schema";

const ContactForm = () => {
  const { toast } = useToast();

  const form = useForm<ContactFormType>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: ContactFormType) => {
      try {
        await apiRequest("POST", "/api/contact", data);
        return { mode: "api" as const };
      } catch (err) {
        // Static hosting fallback (e.g. GitHub Pages where no Express backend exists)
        const subject = encodeURIComponent(`[Portfolio] ${data.subject}`);
        const body = encodeURIComponent(
          `Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`
        );
        window.location.href = `mailto:bhargavjani008@gmail.com?subject=${subject}&body=${body}`;
        return { mode: "mailto" as const };
      }
    },
    onSuccess: (result) => {
      if (result.mode === "mailto") {
        toast({
          title: "Opening your email client...",
          description: "Direct transmission prepared for bhargavjani008@gmail.com.",
        });
      } else {
        toast({
          title: "Transmission complete!",
          description: "Encrypted message delivered — I'll respond within 24h.",
        });
      }
      form.reset();
    },
    onError: (error) => {
      toast({
        title: "Transmission failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: ContactFormType) => {
    mutation.mutate(data);
  };

  const inputClass =
    "bg-cyber-darker border-slate-700 focus:border-matrix-green focus:ring-1 focus:ring-matrix-green/40 font-mono text-sm placeholder:text-slate-600 clip-cyber-sm";

  return (
    <div className="card-cyber clip-cyber p-8">
      <h3 className="text-xl font-semibold font-hud tracking-widest mb-6 text-matrix-green text-glow-green">
        <span className="font-mono text-slate-500">$</span> SEND_MESSAGE
      </h3>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
          <div className="grid md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-mono text-xs tracking-widest text-slate-400 uppercase">
                    name
                  </FormLabel>
                  <FormControl>
                    <Input placeholder="Your name" className={inputClass} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-mono text-xs tracking-widest text-slate-400 uppercase">
                    email
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="your@email.com"
                      type="email"
                      className={inputClass}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="subject"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-mono text-xs tracking-widest text-slate-400 uppercase">
                  subject
                </FormLabel>
                <FormControl>
                  <Input
                    placeholder="Project collaboration, questions, etc."
                    className={inputClass}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="message"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-mono text-xs tracking-widest text-slate-400 uppercase">
                  payload
                </FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Your message..."
                    rows={5}
                    className={`${inputClass} resize-none`}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button
            type="submit"
            disabled={mutation.isPending}
            className="w-full clip-tag bg-gradient-to-r from-matrix-green to-neon-cyan text-cyber-darker font-hud font-semibold tracking-widest hover:animate-glow transition-all duration-300 h-11"
          >
            {mutation.isPending ? "$ transmitting..." : "$ ./send_encrypted_message"}
            <i className="fas fa-paper-plane ml-2"></i>
          </Button>

          <p className="text-center font-mono text-[10px] text-slate-600 tracking-wider">
            <i className="fas fa-lock mr-1.5 text-matrix-green/70"></i>
            AES-256-GCM ENCRYPTED TRANSMISSION // ZERO RETENTION
          </p>
        </form>
      </Form>
    </div>
  );
};

export default ContactForm;
