import Link from "next/link";

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 py-20 text-center text-white">
        <div className="container mx-auto px-4">
          <h1 className="mb-4 text-4xl font-bold">
            About Shameer Trading Services
          </h1>
          <p className="mx-auto max-w-2xl text-xl">
            Your trusted partner for premium office supplies and equipment since
            2024
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        <div className="mx-auto max-w-4xl space-y-16">
          {/* Our Story */}
          <section className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2">
            <div>
              <h2 className="mb-4 text-3xl font-bold text-gray-900">
                Our Story
              </h2>
              <p className="mb-4 text-gray-600">
                Shameer Trading Services was founded with a straightforward
                vision: to equip modern offices and remote workspaces with
                reliable, well-crafted furniture, electronics, and everyday
                supplies.
              </p>
              <p className="mb-4 text-gray-600">
                We carefully evaluate every item in our catalog for durability,
                ergonomics, and practical value so teams can focus on their best
                work without friction.
              </p>
              <p className="text-gray-600">
                Whether you are furnishing a new startup headquarters or
                upgrading a single home desk, our team is ready to support you
                from selection through delivery.
              </p>
            </div>
            <div className="rounded-lg bg-gradient-to-br from-blue-100 to-purple-100 p-8 text-center">
              <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-blue-600 text-white">
                <svg
                  className="h-12 w-12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.8}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900">Quality First</h3>
              <p className="mt-2 text-gray-600">
                Curated products built for daily business performance.
              </p>
            </div>
          </section>

          {/* Our Mission & Values */}
          <section>
            <h2 className="mb-10 text-center text-3xl font-bold text-gray-900">
              Our Mission &amp; Values
            </h2>
            <div className="grid grid-cols-1 gap-8 text-center md:grid-cols-3">
              <div>
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                  <svg
                    className="h-8 w-8"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <h3 className="mb-2 text-xl font-semibold text-gray-900">
                  Quality Assurance
                </h3>
                <p className="text-gray-600">
                  Every product meets our high standards for reliability and
                  long-term comfort.
                </p>
              </div>

              <div>
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600">
                  <svg
                    className="h-8 w-8"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h3 className="mb-2 text-xl font-semibold text-gray-900">
                  Fast Delivery
                </h3>
                <p className="text-gray-600">
                  Prompt fulfillment and dependable shipping keep your team
                  moving smoothly.
                </p>
              </div>

              <div>
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-purple-100 text-purple-600">
                  <svg
                    className="h-8 w-8"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"
                    />
                  </svg>
                </div>
                <h3 className="mb-2 text-xl font-semibold text-gray-900">
                  24/7 Support
                </h3>
                <p className="text-gray-600">
                  Responsive assistance whenever you have questions about an
                  order or product.
                </p>
              </div>
            </div>
          </section>

          {/* Why Choose Us */}
          <section className="rounded-lg bg-white p-8 shadow-md">
            <h2 className="mb-6 text-center text-3xl font-bold text-gray-900">
              Why Choose Shameer Trading Services?
            </h2>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              <div>
                <h3 className="mb-3 text-xl font-semibold text-gray-900">
                  Expert Selection
                </h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start">
                    <span className="mr-2 font-bold text-blue-600">&bull;</span>
                    Hand-picked ergonomic chairs and standing desks
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 font-bold text-blue-600">&bull;</span>
                    Proven productivity electronics and scanners
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 font-bold text-blue-600">&bull;</span>
                    Durable executive accessories and storage
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="mb-3 text-xl font-semibold text-gray-900">
                  Customer Focus
                </h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start">
                    <span className="mr-2 font-bold text-green-600">&bull;</span>
                    Transparent pricing and real-time stock visibility
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 font-bold text-green-600">&bull;</span>
                    Quick turnaround for business and home office orders
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 font-bold text-green-600">&bull;</span>
                    Dedicated support for bulk inquiries and recommendations
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Team */}
          <section className="text-center">
            <h2 className="mb-8 text-3xl font-bold text-gray-900">Our Team</h2>
            <div className="mx-auto max-w-sm">
              <div className="mx-auto mb-4 flex h-32 w-32 items-center justify-center rounded-full bg-gray-200 text-gray-500">
                <svg
                  className="h-16 w-16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900">
                Shameer Rehman
              </h3>
              <p className="font-medium text-blue-600">Founder &amp; CEO</p>
              <p className="mt-2 text-gray-600">
                Passionate about providing the best office solutions to
                businesses.
              </p>
            </div>
          </section>

          {/* Bottom CTA */}
          <section className="rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 p-8 text-center text-white">
            <h2 className="mb-3 text-3xl font-bold">
              Ready to Transform Your Workspace?
            </h2>
            <p className="mb-6 text-lg">
              Discover our premium selection of office supplies and equipment.
            </p>
            <Link
              href="/#products"
              className="inline-block rounded-lg bg-white px-8 py-3 font-semibold text-blue-600 transition-colors hover:bg-gray-100"
            >
              Shop Now
            </Link>
          </section>
        </div>
      </div>
    </>
  );
}
