import type { Metadata } from "next";
import PolicyPage, { A, H2, P } from "@/components/PolicyPage";

export const metadata: Metadata = {
  title: "Refund Policy",
  description:
    "There are no refunds for Reiki sessions or training. What to do if you cannot make a date, and where to return a book.",
  alternates: { canonical: "/refunds" },
};

export default function RefundPolicy() {
  return (
    <PolicyPage title="Refund Policy" date="December 27, 2026">
      <H2>Sessions and training</H2>
      <P>
        There are no refunds for Reiki sessions or for training, at any level, online or in person.
        We share the price and the details before you pay, so please{" "}
        <A href="/contact">ask us anything</A> you need to know first.
      </P>

      <H2>If you cannot make the date</H2>
      <P>
        Write to us as early as you can. We will tell you whether your session or your place in a
        cohort can be moved. Moving it is not guaranteed, and a missed date is not refunded.
      </P>

      <H2>Paying in instalments</H2>
      <P>
        If we agreed on instalments, the payments you have already made are not refunded.
      </P>

      <H2>Books</H2>
      <P>
        When Reiki Evolved is released, returns will be handled by the shop that sold it to you,
        under that shop’s own policy.
      </P>

      <H2>Your rights</H2>
      <P>
        Nothing here takes away a right you have under consumer protection law where you live,
        including Ontario’s Consumer Protection Act.
      </P>

      <H2>Changes and questions</H2>
      <P>
        Any change will be posted here with a new effective date. It will not change the terms of
        something you have already paid for. For anything else, <A href="/contact">write to us</A>.
      </P>
    </PolicyPage>
  );
}
