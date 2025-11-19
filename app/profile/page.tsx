"use client";

import { useState, useEffect } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent } from "@/components/ui/card";
import { RichTextEditor } from "@/components/rich-text-editor";
import {
  Building2,
  User,
  DollarSign,
  FileText,
  ExternalLink,
  Info,
} from "lucide-react";

export default function ProfilePage() {
  const [productType, setProductType] = useState("Software");
  const [problemValue, setProblemValue] = useState("");
  const [solutionValue, setSolutionValue] = useState("");
  const [featuresValue, setFeaturesValue] = useState("");
  const [developmentValue, setDevelopmentValue] = useState("");
  const [marketValue, setMarketValue] = useState("");
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [profileStrength, setProfileStrength] = useState(0);

  // Calculate profile strength based on filled fields
  useEffect(() => {
    const totalFields = 6; // productType, problem, solution, features, development, market
    let filledFields = 0;

    if (productType && productType.trim() !== "") filledFields++;
    if (problemValue && problemValue.trim() !== "") filledFields++;
    if (solutionValue && solutionValue.trim() !== "") filledFields++;
    if (featuresValue && featuresValue.trim() !== "") filledFields++;
    if (developmentValue && developmentValue.trim() !== "") filledFields++;
    if (marketValue && marketValue.trim() !== "") filledFields++;

    const strength = Math.round((filledFields / totalFields) * 100);
    setProfileStrength(strength);
  }, [productType, problemValue, solutionValue, featuresValue, developmentValue, marketValue]);

  const handleGoLive = () => {
    const newErrors: Record<string, boolean> = {};
    
    // Validate required fields
    if (!productType || productType.trim() === "") {
      newErrors.productType = true;
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // If validation passes, proceed
    setErrors({});
    alert("Profile submitted successfully!");
  };

  const sections = [
    { name: "Company", icon: Building2, defaultOpen: false },
    { name: "Pitch", icon: User, defaultOpen: false },
    {
      name: "Fundraising",
      icon: DollarSign,
      defaultOpen: false,
      warning: "1 required field missing",
    },
    {
      name: "Product",
      icon: FileText,
      defaultOpen: true,
      warning: errors.productType ? "1 required field missing" : undefined,
    },
  ];

  return (
    <>
      <div className="fixed top-16 left-64 right-0 z-10 px-8 pt-6 bg-background">
        <div className="rounded-lg bg-zinc-900 px-6 py-4 border border-zinc-800">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-base font-medium text-white">Profile strength</span>
                <Info className="h-5 w-5 text-white/70" />
              </div>
              <div className="w-48">
                <div className="relative h-2 w-full overflow-hidden rounded-full bg-zinc-700">
                  <div 
                    className="h-full rounded-full bg-orange-500 transition-all"
                    style={{ width: `${profileStrength}%` }}
                  />
                </div>
              </div>
              <span className="text-base text-white font-medium">
                {profileStrength}%
              </span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-base text-muted-foreground">
                Saved automatically at 01:15
              </span>
              <Button variant="outline" size="default" className="text-base px-6 py-2 bg-transparent border-white/20 text-white hover:bg-white/10">
                <ExternalLink className="mr-2 h-5 w-5" />
                Preview
              </Button>
              <Button 
                size="default" 
                className="bg-primary text-primary-foreground text-base px-6 py-2"
                onClick={handleGoLive}
              >
                Go live
              </Button>
            </div>
          </div>
        </div>
      </div>
      <div className="w-full px-8 pt-[160px] pb-8 relative z-0 bg-muted/30 min-h-full">
          <Accordion
            type="multiple"
            defaultValue={["product"]}
            className="space-y-4"
          >
            {sections.map((section) => (
              <AccordionItem
                key={section.name}
                value={section.name.toLowerCase()}
                className="rounded-lg border border-border bg-card shadow-sm"
              >
                <AccordionTrigger className="px-6 py-4 hover:no-underline">
                  <div className="flex items-center gap-3">
                    <section.icon className="h-6 w-6 text-muted-foreground" />
                    <span className="text-lg font-medium">{section.name}</span>
                    {section.warning && (
                      <span className="ml-2 text-base text-orange-600">
                        ⓘ {section.warning}
                      </span>
                    )}
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-6">
                  {section.name === "Product" && (
                    <ProductSection
                      productType={productType}
                      setProductType={setProductType}
                      problemValue={problemValue}
                      setProblemValue={setProblemValue}
                      solutionValue={solutionValue}
                      setSolutionValue={setSolutionValue}
                      featuresValue={featuresValue}
                      setFeaturesValue={setFeaturesValue}
                      developmentValue={developmentValue}
                      setDevelopmentValue={setDevelopmentValue}
                      marketValue={marketValue}
                      setMarketValue={setMarketValue}
                      errors={errors}
                      setErrors={setErrors}
                    />
                  )}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
    </>
  );
}

interface ProductSectionProps {
  productType: string;
  setProductType: (value: string) => void;
  problemValue: string;
  setProblemValue: (value: string) => void;
  solutionValue: string;
  setSolutionValue: (value: string) => void;
  featuresValue: string;
  setFeaturesValue: (value: string) => void;
  developmentValue: string;
  setDevelopmentValue: (value: string) => void;
  marketValue: string;
  setMarketValue: (value: string) => void;
  errors: Record<string, boolean>;
  setErrors: React.Dispatch<React.SetStateAction<Record<string, boolean>>>;
}

function ProductSection({
  productType,
  setProductType,
  problemValue,
  setProblemValue,
  solutionValue,
  setSolutionValue,
  featuresValue,
  setFeaturesValue,
  developmentValue,
  setDevelopmentValue,
  marketValue,
  setMarketValue,
  errors,
  setErrors,
}: ProductSectionProps) {
  return (
    <div className="space-y-6">
      <Card className="border-primary/20 bg-primary/5">
        <CardContent className="p-4">
          <div className="flex items-start gap-2">
            <Info className="mt-0.5 h-4 w-4 text-primary" />
            <p className="text-sm text-foreground">
              Even without a developed product, pre-seed investors seek startups
              that clearly define the problem, target market, and proposed
              solution.
            </p>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-6">
        <div>
          <label className="mb-2 block text-base font-medium">
            Type of product
            <span className="ml-1 text-red-500">(Required)</span>
          </label>
          <div className="relative">
            <Input
              value={productType}
              onChange={(e) => {
                setProductType(e.target.value);
                if (errors.productType) {
                  setErrors((prev) => {
                    const newErrors = { ...prev };
                    delete newErrors.productType;
                    return newErrors;
                  });
                }
              }}
              className={`pr-10 text-base h-11 ${errors.productType ? "border-red-500 ring-red-500" : ""}`}
            />
            <svg
              className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </div>
          {errors.productType && (
            <p className="mt-1 text-sm text-red-500">This field is required</p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <label className="mb-2 block text-base font-medium">
              What problem are you solving?
              <span className="ml-1 text-sm font-normal text-muted-foreground">
                (Nice to have)
              </span>
            </label>
            <RichTextEditor
              placeholder="Write here..."
              value={problemValue}
              onChange={setProblemValue}
            />
          </div>
          <div>
            <Card className="border-primary/20 bg-primary/5">
              <CardContent className="p-4">
                <div className="flex items-start gap-2">
                  <Info className="mt-0.5 h-4 w-4 text-primary" />
                  <p className="text-sm text-foreground">
                    At the pre-seed stage, investors focus on the idea and
                    initial validation of the problem. Clearly articulate the
                    specific problem you aim to solve. Use storytelling and show
                    your passion by explaining how the problem affects potential
                    users, how they are currently dealing with it, and why these
                    solutions are insufficient.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div>
          <label className="mb-2 block text-base font-medium">
            How do you solve this problem? Describe your solution
            <span className="ml-1 text-sm font-normal text-muted-foreground">
              (Nice to have)
            </span>
          </label>
          <RichTextEditor
            placeholder="Write here..."
            value={solutionValue}
            onChange={setSolutionValue}
          />
        </div>

        <div>
          <label className="mb-2 block text-base font-medium">
            What are the key features / innovation?
            <span className="ml-1 text-sm font-normal text-muted-foreground">
              (Nice to have)
            </span>
          </label>
          <RichTextEditor
            placeholder="Write here..."
            value={featuresValue}
            onChange={setFeaturesValue}
          />
        </div>

        <div>
          <label className="mb-2 block text-base font-medium">
            Details on the development stage
            <span className="ml-1 text-sm font-normal text-muted-foreground">
              (Nice to have)
            </span>
          </label>
          <RichTextEditor
            placeholder="Write here..."
            value={developmentValue}
            onChange={setDevelopmentValue}
          />
        </div>

        <div>
          <label className="mb-2 block text-base font-medium">
            What is your target market? Describe its size, geo and your
            audience.
            <span className="ml-1 text-sm font-normal text-muted-foreground">
              (Nice to have)
            </span>
          </label>
          <RichTextEditor
            placeholder="Write here..."
            value={marketValue}
            onChange={setMarketValue}
          />
        </div>
      </div>
    </div>
  );
}

