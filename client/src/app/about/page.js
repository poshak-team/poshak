import SectionHeading from "@/components/shop/SectionHeading";
import Container from "@/components/ui/Container";
import Image from "next/image";
export const metadata = {
  title: "About Us | POSHAK",
  description:
    "Learn more about POSHAK, your one-stop online clothing destination in Nepal for men, women, kids, and accessories.",
};

function AboutPage() {
  return (
    <div>
      <Container>
        <section className="py-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
            {/* Left Column: Image */}
            <div className="relative mx-auto aspect-[34/43] w-full max-w-lg overflow-hidden bg-white lg:mx-0 lg:max-w-none">
              <Image
                src="/assets/images/about-us.png"
                alt="Three friends wearing POSHAK casual outfits"
                fill
                preload
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-top"
              />
            </div>

            {/* Right Column: Content */}
            <div className="flex flex-col text-[#1F1F1F]">
              {/* About Us Block */}
              <div>
                <SectionHeading
                  title="ABOUT US"
                  as="h1"
                  centered
                  className="mb-6 lg:mb-8"
                  titleClassName="text-3xl font-semibold tracking-wide sm:text-4xl"
                />
                <div className="space-y-2 text-sm leading-normal">
                  <p>
                    Welcome to POSHAK, your one-stop online clothing destination
                    where style meets comfort and quality. We believe that
                    fashion is more than just clothing &mdash; it&apos;s a way
                    to express your personality, confidence, and individuality.
                  </p>
                  <p>
                    At POSHAK, we aim to make shopping simple, convenient, and
                    enjoyable for everyone. Our online clothing store offers a
                    wide range of fashion collections for men, women, and kids,
                    along with accessories such as bags and caps. From everyday
                    essentials to timeless styles for special occasions, we
                    bring fashion closer to you.
                  </p>
                  <p>
                    Our goal is to provide a smooth and user-friendly shopping
                    experience where customers can easily explore products,
                    discover new arrivals, compare styles, and shop from the
                    comfort of their homes.
                  </p>
                </div>
              </div>

              {/* Our Story Block */}
              <div className="mt-10">
                <SectionHeading
                  title="Our Story"
                  centered
                  className="mb-6 lg:mb-8"
                  titleClassName="text-2xl font-semibold sm:text-[26px]"
                />
                <div className="space-y-2 text-sm leading-normal">
                  <p>
                    POSHAK was developed with a vision to create a convenient
                    and user-friendly online clothing shopping experience in
                    Nepal. Recognizing the growing interest in online fashion
                    shopping, we wanted to build a platform where customers
                    could explore a variety of clothing collections without the
                    limitations of traditional shopping. With a focus on
                    simplicity, accessibility, and modern design, POSHAK brings
                    different fashion categories together under one platform.
                    Our goal is to connect customers with styles they love while
                    making the entire shopping journey easier and more
                    enjoyable.
                  </p>
                  <p>
                    As a growing online clothing store concept, POSHAK
                    represents our commitment to combining fashion with
                    technology and creating a digital shopping experience that
                    meets the needs of modern customers.
                  </p>
                </div>
              </div>

              {/* Tagline */}
              <p className="pt-6 text-sm font-semibold  text-ink-black">
                POSHAK &ndash; Timeless Styles for Every Occasion.
              </p>
            </div>
          </div>
        </section>
      </Container>
    </div>
  );
}

export default AboutPage;
