import type { Metadata } from "next";
import PolicyPage, { A, H2, P } from "@/components/PolicyPage";

export const metadata: Metadata = {
  title: "Disclaimer",
  description:
    "Reiki is a complement to medical care and never a replacement. What sessions and training are, and where to find help right now.",
  alternates: { canonical: "/disclaimer" },
};

export default function Disclaimer() {
  return (
    <PolicyPage title="Disclaimer" date="December 27, 2026">
      <H2>If you are in danger now</H2>
      <P>
        Nobody watches this website for emergencies. In Canada or the United States, call or text{" "}
        <A href="tel:988">988</A> at any hour. First Nations, Inuit and Métis people in Canada can
        call the Hope for Wellness Help Line at <A href="tel:+18552423310">1-855-242-3310</A>. If
        you are in immediate danger, call 911 or your local emergency number.
      </P>

      <H2>Not a substitute for care</H2>
      <P>
        Reiki is a complement to medical and mental health care. It never replaces them. We are not
        doctors, psychologists or prescribers. We do not diagnose, and we will never tell you to
        stop a treatment. Nothing on this website is medical, psychological or legal advice.
      </P>
      <P>
        If you are living with serious illness, a mental health condition or active trauma, please
        keep working with your care team and tell them about any sessions you have.
      </P>

      <H2>Science and spirit</H2>
      <P>
        This website talks about research and about quantum physics. The physics is used as a way of
        describing an experience. Science has not established that it explains how Reiki works, and
        studies of Reiki have had mixed results.
      </P>

      <H2>What the certificate means</H2>
      <P>
        A Quantum Shamanic Reiki certificate says that you completed that level with us. It is not a
        government licence, and it does not allow you to practise medicine or any other regulated
        profession. Before you offer sessions to the public, find out what applies where you live,
        including insurance.
      </P>

      <H2>No promised results</H2>
      <P>
        Many people find a session restful. Some notice very little. We make no promise about what
        you will feel or what will change.
      </P>

      <H2>Aurora</H2>
      <P>
        Aurora is an AI chatbot. AI makes mistakes, and it can state them with confidence. Its
        replies are not advice. Check anything that matters, such as a price or a date, on the page
        itself or with us.
      </P>

      <H2>Accuracy</H2>
      <P>
        We try to keep every page correct, and we fix mistakes when we find them. Session details,
        training dates and tuition can change. We confirm them with you in writing before you pay.
        The website is provided as it is, without warranties of any kind, to the extent the law
        allows.
      </P>

      <H2>Links</H2>
      <P>
        Some pages link to other websites. We do not control them, and they set their own terms.
      </P>

      <H2>Legal limits</H2>
      <P>
        To the extent the law allows, we are not responsible for loss or harm that results from
        using this website or relying on what is written here. Some places do not allow that kind of
        limit. Where that is so, you keep every right the law gives you.
      </P>

      <H2>Changes and questions</H2>
      <P>
        Any change will be posted here with a new effective date. If something on this page is
        unclear, <A href="/contact">write to us</A>.
      </P>
    </PolicyPage>
  );
}
