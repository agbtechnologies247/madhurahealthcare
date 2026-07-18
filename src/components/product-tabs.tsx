"use client";

import { Product } from "@/lib/data";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export function ProductTabs({ product }: { product: Product }) {
  return (
    <Tabs defaultValue="overview" className="w-full">
      <TabsList className="w-full justify-start border-b rounded-none h-auto p-0 bg-transparent mb-8 flex-wrap">
        <TabsTrigger value="overview" className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-blue-600 data-[state=active]:shadow-none data-[state=active]:bg-transparent pb-3 px-6 text-base">Overview</TabsTrigger>
        {product.technicalSpecs?.length > 0 && (
          <TabsTrigger value="specs" className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-blue-600 data-[state=active]:shadow-none data-[state=active]:bg-transparent pb-3 px-6 text-base">Technical Specs</TabsTrigger>
        )}
        {product.usageInstructions?.length > 0 && (
          <TabsTrigger value="usage" className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-blue-600 data-[state=active]:shadow-none data-[state=active]:bg-transparent pb-3 px-6 text-base">Usage Guide</TabsTrigger>
        )}
        {product.faqs?.length > 0 && (
          <TabsTrigger value="faq" className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-blue-600 data-[state=active]:shadow-none data-[state=active]:bg-transparent pb-3 px-6 text-base">FAQ</TabsTrigger>
        )}
      </TabsList>
      
      <TabsContent value="overview" className="mt-0 outline-none">
        <div className="prose prose-slate max-w-none">
          <p className="text-lg text-slate-700 leading-relaxed">{product.overview || product.shortDescription}</p>
          
          {product.benefits && product.benefits.length > 0 && (
            <div className="mt-8">
              <h3 className="text-xl font-bold text-slate-900 mb-4">Key Benefits</h3>
              <ul className="grid sm:grid-cols-2 gap-3 list-none pl-0">
                {product.benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-start">
                    <svg className="w-5 h-5 text-green-600 mr-3 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                    <span className="text-slate-700">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </TabsContent>

      {product.technicalSpecs?.length > 0 && (
        <TabsContent value="specs" className="mt-0 outline-none">
          <div className="border rounded-xl overflow-hidden bg-white">
            <table className="w-full text-left text-sm text-slate-700">
              <tbody>
                {product.technicalSpecs.map((spec, idx) => (
                  <tr key={idx} className={idx % 2 === 0 ? "bg-slate-50" : "bg-white"}>
                    <th className="py-3 px-6 font-semibold w-1/3 border-r border-slate-100">{spec.key}</th>
                    <td className="py-3 px-6">{spec.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </TabsContent>
      )}

      {product.usageInstructions?.length > 0 && (
        <TabsContent value="usage" className="mt-0 outline-none">
          <div className="bg-slate-50 rounded-xl p-6 md:p-8 border border-slate-100">
            <h3 className="text-lg font-bold text-slate-900 mb-6">How to use {product.name}</h3>
            <ol className="space-y-6 relative border-l border-blue-200 ml-3">
              {product.usageInstructions.map((step, idx) => (
                <li key={idx} className="pl-8 relative">
                  <span className="absolute -left-3.5 top-0 w-7 h-7 rounded-full bg-blue-100 text-blue-600 font-bold flex items-center justify-center text-sm ring-4 ring-slate-50">
                    {idx + 1}
                  </span>
                  <p className="text-slate-700 pt-0.5">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </TabsContent>
      )}

      {product.faqs?.length > 0 && (
        <TabsContent value="faq" className="mt-0 outline-none">
          <Accordion className="w-full">
            {product.faqs.map((faq, idx) => (
              <AccordionItem key={idx} value={`item-${idx}`} className="border-b-slate-200">
                <AccordionTrigger className="text-left text-slate-900 font-semibold hover:text-blue-600">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-slate-600 text-base leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </TabsContent>
      )}
    </Tabs>
  );
}
