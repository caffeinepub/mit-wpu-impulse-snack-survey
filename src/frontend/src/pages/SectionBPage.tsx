import { LikertGrid } from "../components/LikertGrid";
import { SectionCard } from "../components/SectionCard";
import { SubSection } from "../components/SubSection";

const LIKERT_LABELS = ["SD", "D", "N", "A", "SA"];

const IBT_ITEMS = [
  {
    code: "IBT1",
    statement:
      "I often buy snacks/sweets spontaneously when using quick-commerce apps",
  },
  {
    code: "IBT2",
    statement:
      '"Just do it" describes my way of buying snacks/sweets on these apps',
  },
  {
    code: "IBT3",
    statement:
      "I sometimes can't suppress the urge to order snacks even when not hungry",
  },
  {
    code: "IBT4",
    statement:
      "I tend to add extra snack items to my cart at the last moment before checkout",
  },
  {
    code: "IBT5",
    statement:
      "I frequently order snacks/sweets not on my mind before opening the app",
  },
];

const DOP_ITEMS = [
  {
    code: "DOP1",
    statement:
      "Flash sales and limited-time discounts trigger my impulse snack purchases",
  },
  {
    code: "DOP2",
    statement: '"Buy 1 get 1" offers on snacks make me buy more than planned',
  },
  {
    code: "DOP3",
    statement: "Free delivery thresholds encourage me to add extra snack items",
  },
  {
    code: "DOP4",
    statement:
      "Coupon codes and first-time user offers prompt unplanned purchases",
  },
  {
    code: "DOP5",
    statement: '"Combo offers" tempt me to buy snacks impulsively',
  },
];

const PQF_ITEMS = [
  {
    code: "PQF1",
    statement: "High-quality images of snacks make them more tempting to buy",
  },
  {
    code: "PQF2",
    statement:
      "Brand names (e.g., Haldiram's, Nestle, Amul) influence my impulse purchases",
  },
  {
    code: "PQF3",
    statement:
      "Detailed product descriptions (ingredients, freshness) build trust for impulse buying",
  },
  {
    code: "PQF4",
    statement:
      '"Premium" or "imported" snack labels trigger my curiosity to buy',
  },
];

const AC_ITEMS = [
  {
    code: "AC1",
    statement:
      "Push notifications about snacks/sweets trigger unplanned orders",
  },
  {
    code: "AC2",
    statement:
      '"Trending now" or "bestseller" tags influence my impulse choices',
  },
  {
    code: "AC3",
    statement: "Personalized recommendations lead to unplanned additions",
  },
  {
    code: "AC4",
    statement:
      '"Limited stock" or "selling fast" alerts create urgency for impulse buying',
  },
];

const PE_ITEMS = [
  {
    code: "PE1",
    statement:
      "Friends in hostel/PG ordering together affect my impulse purchases",
  },
  {
    code: "PE2",
    statement: "Recommendations from roommates lead to unplanned orders",
  },
  {
    code: "PE3",
    statement: "Seeing others enjoy snacks on social media prompts me to order",
  },
  {
    code: "PE4",
    statement: "Sharing snack photos in hostel/PG groups creates FOMO",
  },
];

const MES_ITEMS = [
  {
    code: "MES1",
    statement: "I order snacks impulsively when feeling stressed or bored",
  },
  {
    code: "MES2",
    statement: "Late-night cravings trigger impulse snack purchases",
  },
  {
    code: "MES3",
    statement:
      "Celebratory moods (weekends, festivals) lead to unplanned sweet purchases",
  },
  {
    code: "MES4",
    statement:
      "Feeling homesick triggers buying comfort snacks from home region",
  },
  {
    code: "MES5",
    statement: "I buy more snacks impulsively when feeling happy and carefree",
  },
  {
    code: "MES6",
    statement: "Late-night study sessions trigger impulse snack orders",
  },
];

const YPC_ITEMS = [
  {
    code: "YPC1",
    statement:
      "First salary/income increases my spending on impulse snack purchases",
    optional: true,
  },
  {
    code: "YPC2",
    statement: "Work stress triggers impulse snack orders during office hours",
    optional: true,
  },
  {
    code: "YPC3",
    statement:
      "Peer culture in workplace (colleagues ordering together) influences impulse buying",
    optional: true,
  },
];

const PRF_ITEMS = [
  {
    code: "PRF1",
    statement:
      "Availability of Cash on Delivery (COD) makes impulse buying easier",
  },
  {
    code: "PRF2",
    statement:
      "Digital wallet balance (PhonePe, GPay, Paytm) encourages small impulse purchases",
  },
  {
    code: "PRF3",
    statement:
      "Small ticket size (Rs.50-100) of snacks makes payment feel insignificant",
  },
];

interface SectionBPageProps {
  values: Record<string, number>;
  onChange: (code: string, value: number) => void;
  errors: Record<string, string>;
}

export function SectionBPage({ values, onChange, errors }: SectionBPageProps) {
  return (
    <div className="animate-fade-in">
      <SectionCard
        title="Section B: Identification of Relevant Factors"
        subtitle="Rate your agreement: 1 = Strongly Disagree → 5 = Strongly Agree"
        badge="B"
      >
        <SubSection code="IBT" title="Impulse Buying Tendency">
          <LikertGrid
            items={IBT_ITEMS}
            values={values}
            onChange={onChange}
            labels={LIKERT_LABELS}
          />
        </SubSection>

        <SubSection code="DOP" title="Discount Offers &amp; Promotions">
          <LikertGrid
            items={DOP_ITEMS}
            values={values}
            onChange={onChange}
            labels={LIKERT_LABELS}
          />
        </SubSection>

        <SubSection code="PQF" title="Product Quality &amp; Features">
          <LikertGrid
            items={PQF_ITEMS}
            values={values}
            onChange={onChange}
            labels={LIKERT_LABELS}
          />
        </SubSection>

        <SubSection code="AC" title="App Communication">
          <LikertGrid
            items={AC_ITEMS}
            values={values}
            onChange={onChange}
            labels={LIKERT_LABELS}
          />
        </SubSection>

        <SubSection code="PE" title="Peer Effect">
          <LikertGrid
            items={PE_ITEMS}
            values={values}
            onChange={onChange}
            labels={LIKERT_LABELS}
          />
        </SubSection>

        <SubSection code="MES" title="Mood &amp; Emotional State">
          <LikertGrid
            items={MES_ITEMS}
            values={values}
            onChange={onChange}
            labels={LIKERT_LABELS}
          />
        </SubSection>

        <SubSection
          code="YPC"
          title="Young Professional Context"
          note="Answer only if Young Professional (optional for students)"
        >
          <LikertGrid
            items={YPC_ITEMS}
            values={values}
            onChange={onChange}
            labels={LIKERT_LABELS}
          />
        </SubSection>

        <SubSection code="PRF" title="Payment-Related Factors">
          <LikertGrid
            items={PRF_ITEMS}
            values={values}
            onChange={onChange}
            labels={LIKERT_LABELS}
          />
        </SubSection>

        {errors.section_b && (
          <p
            className="text-destructive text-xs mt-2"
            data-ocid="sectionb.error_state"
          >
            {errors.section_b}
          </p>
        )}
      </SectionCard>
    </div>
  );
}
