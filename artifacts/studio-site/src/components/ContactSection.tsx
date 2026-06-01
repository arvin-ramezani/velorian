import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/context/LanguageContext";

const formSchema = z.object({
  name: z.string().min(2, "Required"),
  email: z.string().email("Invalid email"),
  company: z.string().optional(),
  type: z.string({ required_error: "Required" }),
  budget: z.string({ required_error: "Required" }),
  summary: z.string().min(10, "Please provide more details"),
});

export function ContactSection() {
  const { toast } = useToast();
  const { t } = useLanguage();
  const tc = t.contact;

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", email: "", company: "", summary: "" },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({ title: tc.successTitle, description: tc.successDescription });
    form.reset();
  }

  return (
    <section id="contact" className="py-32 px-6 max-w-7xl mx-auto border-t border-border/50">
      <div className="grid lg:grid-cols-2 gap-16">
        <div>
          <h2 className="text-4xl lg:text-5xl font-bold tracking-tight mb-6">{tc.title}</h2>
          <p className="text-lg text-muted-foreground max-w-md">{tc.description}</p>
        </div>

        <div className="bg-card border border-border p-8 rounded-2xl shadow-[var(--shadow-card)]">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{tc.name}</FormLabel>
                      <FormControl>
                        <Input placeholder={tc.namePlaceholder} {...field} data-testid="input-name" />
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
                      <FormLabel>{tc.email}</FormLabel>
                      <FormControl>
                        <Input placeholder={tc.emailPlaceholder} type="email" {...field} data-testid="input-email" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="company"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{tc.company}</FormLabel>
                    <FormControl>
                      <Input placeholder={tc.companyPlaceholder} {...field} data-testid="input-company" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid sm:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="type"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{tc.type}</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-type">
                            <SelectValue placeholder={tc.typePlaceholder} />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {tc.typeOptions.map(opt => (
                            <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="budget"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{tc.budget}</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-budget">
                            <SelectValue placeholder={tc.budgetPlaceholder} />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {tc.budgetOptions.map(opt => (
                            <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="summary"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{tc.summary}</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder={tc.summaryPlaceholder}
                        className="min-h-[120px] resize-y"
                        {...field}
                        data-testid="textarea-summary"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" className="w-full h-12 text-base" data-testid="button-send-message">
                {tc.submit}
              </Button>
            </form>
          </Form>
        </div>
      </div>
    </section>
  );
}
