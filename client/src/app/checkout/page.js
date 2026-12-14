import Image from "next/image";
import Link from "next/link";

/* ------------------------------------------------------------------ */
/*  Poshak – Checkout page (desktop frame: 1440 × 990)                 */
/* ------------------------------------------------------------------ */

const orderItems = [
  { name: "Sleeveless Dress", qty: 1, price: "1,500" },
  { name: "Casual Dress", qty: 2, price: "2,400", nudge: true },
  { name: "Men’s Wear", qty: 3, price: "3,000" },
];

const navLinks = [
  { label: "Home", href: "/", left: "left-[166px]" },
  { label: "Shop", href: "/shop", left: "left-[254px]" },
  { label: "Wishlist", href: "/wishlist", left: "left-[336px]" },
  { label: "My Account", href: "/account", left: "left-[437px]" },
  { label: "Orders", href: "/orders", left: "left-[564px]" },
  { label: "Addresses", href: "/addresses", left: "left-[658px]" },
  { label: "Settings", href: "/settings", left: "left-[777px]" },
  { label: "Logout", href: "/logout", left: "left-[881px]" },
];

const provinces = [
  "Koshi",
  "Madhesh",
  "Bagmati",
  "Gandaki",
  "Lumbini",
  "Karnali",
  "Sudurpashchim",
];

const cities = ["Kathmandu", "Lalitpur", "Bhaktapur", "Pokhara", "Biratnagar", "Butwal"];

/* shared control look: 14px text, #D9D9D9 fill, 18 % black border, 10px radius */
const control =
  "block w-full rounded-[10px] border border-black/[0.18] bg-[#d9d9d9] px-[10px] text-[14px] leading-5 text-black placeholder:text-black";

/* ---------------------------- small parts --------------------------- */

function Required({ className = "" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 9 9"
      className={`mt-[3px] h-[9px] w-[9px] shrink-0 ${className}`}
    >
      <path
        d="M4.5 4.5V1.125M4.5 4.5L1.125 3.5625M4.5 4.5L7.875 3.5625M4.5 4.5L6.75 7.6875M4.5 4.5L2.25 7.6875"
        fill="none"
        stroke="#FB0859"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Field({ id, label, required, starGap = "ml-[6px]", className = "", children }) {
  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="mb-[6px] flex h-5 items-start text-[14px] leading-5 text-black"
      >
        {label}
        {required && <Required className={starGap} />}
      </label>
      {children}
    </div>
  );
}

function Caret({ className = "" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 10 5"
      className={`pointer-events-none absolute top-[21px] h-[5px] w-[10px] ${className}`}
    >
      <path d="M0 0L5 5L10 0H0Z" fill="#000" />
    </svg>
  );
}

/* ------------------------------ page -------------------------------- */

export default function CheckoutPage() {
  return (
    <div className="min-h-screen bg-white">
      <main className="relative mx-auto h-[990px] w-[1440px] overflow-hidden bg-white font-sans text-black">
        {/* =============================== HEADER =============================== */}
        <header className="relative z-10 h-[107px] w-full bg-white shadow-[0_4px_4px_rgba(0,0,0,0.25)]">
          {/* logo */}
          <Link href="/" aria-label="Poshak home">
            <Image
              src="/poshak-logo.png"
              alt="Poshak"
              width={98}
              height={47}
              priority
              className="absolute left-[83px] top-[5px] h-[47px] w-[98px]"
            />
          </Link>

          {/* search */}
          <div className="absolute left-[471px] top-[10px] h-[37px] w-[497px] rounded-[13px] border border-[#868686] bg-[#f3f3f3]">
            <svg
              aria-hidden="true"
              viewBox="484 20 17 17"
              className="absolute left-[12px] top-[9px] h-[17px] w-[17px]"
              fill="#000"
            >
              <path d="M499.766 35.1895L494.693 30.1172C495.48 29.0996 495.906 27.8555 495.906 26.5469C495.906 24.9805 495.295 23.5117 494.189 22.4043C493.084 21.2969 491.611 20.6875 490.047 20.6875C488.482 20.6875 487.01 21.2988 485.904 22.4043C484.797 23.5098 484.188 24.9805 484.188 26.5469C484.188 28.1113 484.799 29.584 485.904 30.6895C487.01 31.7969 488.48 32.4062 490.047 32.4062C491.355 32.4062 492.598 31.9805 493.615 31.1953L498.688 36.2656C498.702 36.2805 498.72 36.2923 498.739 36.3004C498.759 36.3084 498.78 36.3126 498.801 36.3126C498.822 36.3126 498.843 36.3084 498.862 36.3004C498.882 36.2923 498.899 36.2805 498.914 36.2656L499.766 35.416C499.781 35.4011 499.792 35.3835 499.8 35.364C499.808 35.3446 499.813 35.3238 499.813 35.3027C499.813 35.2817 499.808 35.2609 499.8 35.2414C499.792 35.222 499.781 35.2043 499.766 35.1895ZM493.141 29.6406C492.312 30.4668 491.215 30.9219 490.047 30.9219C488.879 30.9219 487.781 30.4668 486.953 29.6406C486.127 28.8125 485.672 27.7148 485.672 26.5469C485.672 25.3789 486.127 24.2793 486.953 23.4531C487.781 22.627 488.879 22.1719 490.047 22.1719C491.215 22.1719 492.314 22.625 493.141 23.4531C493.967 24.2813 494.422 25.3789 494.422 26.5469C494.422 27.7148 493.967 28.8145 493.141 29.6406Z" />
            </svg>
            <input
              type="search"
              placeholder="Search ..."
              aria-label="Search"
              className="h-full w-full rounded-[13px] bg-transparent pl-[39px] pr-4 text-[14px] text-black placeholder:text-black"
            />
          </div>

          {/* wishlist */}
          <Link href="/wishlist" aria-label="Wishlist">
            <svg
              aria-hidden="true"
              viewBox="1094 13 30 26"
              className="absolute left-[1094px] top-[13px] h-[26px] w-[30px]"
              fill="none"
            >
              <path
                d="M1103.38 15C1099.58 15 1096.5 18.0781 1096.5 21.875C1096.5 28.75 1104.62 35 1109 36.4538C1113.38 35 1121.5 28.75 1121.5 21.875C1121.5 18.0781 1118.42 15 1114.62 15C1112.3 15 1110.24 16.1544 1109 17.9213C1108.37 17.0184 1107.52 16.2815 1106.54 15.773C1105.57 15.2645 1104.48 14.9994 1103.38 15Z"
                stroke="#000"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>

          {/* cart */}
          <Link href="/cart" aria-label="Cart">
            <svg
              aria-hidden="true"
              viewBox="1173 13 28 25"
              className="absolute left-[1173px] top-[13px] h-[25px] w-[28px]"
              fill="#000"
            >
              <path d="M1199.04 30.5635H1181.59L1182.47 28.7793L1197.02 28.7529C1197.51 28.7529 1197.94 28.4014 1198.02 27.915L1200.04 16.6328C1200.09 16.3369 1200.01 16.0322 1199.82 15.8008C1199.72 15.6869 1199.61 15.5951 1199.47 15.5319C1199.34 15.4686 1199.19 15.4354 1199.04 15.4346L1180.53 15.373L1180.37 14.6289C1180.27 14.1543 1179.84 13.8086 1179.35 13.8086H1174.83C1174.55 13.8086 1174.29 13.9176 1174.1 14.1115C1173.9 14.3054 1173.79 14.5685 1173.79 14.8428C1173.79 15.1171 1173.9 15.3801 1174.1 15.574C1174.29 15.768 1174.55 15.877 1174.83 15.877H1178.52L1179.21 19.1641L1180.91 27.4053L1178.72 30.9824C1178.6 31.136 1178.54 31.3184 1178.52 31.5089C1178.5 31.6995 1178.54 31.8905 1178.63 32.0605C1178.81 32.4092 1179.16 32.6289 1179.55 32.6289H1181.39C1181 33.1499 1180.79 33.7844 1180.79 34.4365C1180.79 36.0947 1182.14 37.4424 1183.79 37.4424C1185.45 37.4424 1186.8 36.0947 1186.8 34.4365C1186.8 33.7832 1186.58 33.1475 1186.2 32.6289H1190.92C1190.52 33.1499 1190.31 33.7844 1190.31 34.4365C1190.31 36.0947 1191.66 37.4424 1193.32 37.4424C1194.98 37.4424 1196.33 36.0947 1196.33 34.4365C1196.33 33.7832 1196.11 33.1475 1195.72 32.6289H1199.04C1199.61 32.6289 1200.08 32.166 1200.08 31.5947C1200.07 31.3207 1199.96 31.0585 1199.77 30.8653C1199.57 30.6721 1199.31 30.5636 1199.04 30.5635ZM1180.96 17.4121L1197.83 17.4678L1196.17 26.7197L1182.92 26.7432L1180.96 17.4121ZM1183.79 35.3623C1183.29 35.3623 1182.87 34.9463 1182.87 34.4365C1182.87 33.9268 1183.29 33.5107 1183.79 33.5107C1184.3 33.5107 1184.72 33.9268 1184.72 34.4365C1184.72 34.6821 1184.62 34.9175 1184.45 35.0912C1184.28 35.2648 1184.04 35.3623 1183.79 35.3623ZM1193.32 35.3623C1192.81 35.3623 1192.39 34.9463 1192.39 34.4365C1192.39 33.9268 1192.81 33.5107 1193.32 33.5107C1193.83 33.5107 1194.25 33.9268 1194.25 34.4365C1194.25 34.6821 1194.15 34.9175 1193.97 35.0912C1193.8 35.2648 1193.56 35.3623 1193.32 35.3623Z" />
            </svg>
          </Link>

          {/* notifications */}
          <Link href="/notifications" aria-label="Notifications">
            <svg
              aria-hidden="true"
              viewBox="1252 11 26 28"
              className="absolute left-[1252px] top-[11px] h-[28px] w-[26px]"
              fill="#000"
            >
              <path d="M1277.09 33.193C1276.29 32.4766 1275.59 31.6553 1275 30.7513C1274.36 29.5037 1273.98 28.1408 1273.88 26.743V22.6263C1273.88 20.431 1273.09 18.3092 1271.64 16.6596C1270.19 15.01 1268.19 13.9462 1266.01 13.668V12.593C1266.01 12.2979 1265.89 12.0149 1265.68 11.8063C1265.48 11.5977 1265.19 11.4805 1264.9 11.4805C1264.6 11.4805 1264.32 11.5977 1264.11 11.8063C1263.9 12.0149 1263.78 12.2979 1263.78 12.593V13.6846C1261.63 13.9829 1259.65 15.0532 1258.22 16.6972C1256.79 18.3413 1256.01 20.4477 1256.01 22.6263V26.743C1255.91 28.1408 1255.52 29.5037 1254.88 30.7513C1254.31 31.6533 1253.62 32.4744 1252.83 33.193C1252.74 33.2711 1252.67 33.3672 1252.62 33.475C1252.57 33.5827 1252.54 33.6996 1252.54 33.818V34.9513C1252.54 35.1723 1252.63 35.3843 1252.79 35.5406C1252.94 35.6968 1253.16 35.7846 1253.38 35.7846H1276.54C1276.76 35.7846 1276.98 35.6968 1277.13 35.5406C1277.29 35.3843 1277.38 35.1723 1277.38 34.9513V33.818C1277.38 33.6996 1277.35 33.5827 1277.3 33.475C1277.25 33.3672 1277.18 33.2711 1277.09 33.193ZM1254.28 34.118C1255.05 33.3688 1255.73 32.5295 1256.31 31.618C1257.11 30.1113 1257.58 28.4482 1257.68 26.743V22.6263C1257.65 21.6497 1257.82 20.6764 1258.17 19.7644C1258.52 18.8524 1259.05 18.0203 1259.73 17.3177C1260.41 16.6152 1261.22 16.0564 1262.12 15.6749C1263.02 15.2933 1263.99 15.0966 1264.96 15.0966C1265.94 15.0966 1266.91 15.2933 1267.81 15.6749C1268.71 16.0564 1269.52 16.6152 1270.2 17.3177C1270.88 18.0203 1271.41 18.8524 1271.76 19.7644C1272.11 20.6764 1272.28 21.6497 1272.24 22.6263V26.743C1272.34 28.4482 1272.81 30.1113 1273.62 31.618C1274.19 32.5295 1274.88 33.3688 1275.65 34.118H1254.28Z" />
              <path d="M1265 38.568C1265.52 38.5559 1266.03 38.3585 1266.42 38.0108C1266.81 37.6631 1267.07 37.1874 1267.15 36.668H1262.77C1262.84 37.2016 1263.11 37.6884 1263.53 38.0379C1263.94 38.3874 1264.46 38.5758 1265 38.568Z" />
            </svg>
          </Link>

          {/* profile */}
          <Link href="/account" aria-label="My account">
            <svg
              aria-hidden="true"
              viewBox="1331 13 24 24"
              className="absolute left-[1331px] top-[13px] h-[24px] w-[24px]"
              fill="#000"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M1338 18.75C1338 17.4239 1338.53 16.1521 1339.46 15.2145C1340.4 14.2768 1341.67 13.75 1343 13.75C1344.33 13.75 1345.6 14.2768 1346.54 15.2145C1347.47 16.1521 1348 17.4239 1348 18.75C1348 20.0761 1347.47 21.3479 1346.54 22.2855C1345.6 23.2232 1344.33 23.75 1343 23.75C1341.67 23.75 1340.4 23.2232 1339.46 22.2855C1338.53 21.3479 1338 20.0761 1338 18.75ZM1338 26.25C1336.34 26.25 1334.75 26.9085 1333.58 28.0806C1332.41 29.2527 1331.75 30.8424 1331.75 32.5C1331.75 33.4946 1332.15 34.4484 1332.85 35.1517C1333.55 35.8549 1334.51 36.25 1335.5 36.25H1350.5C1351.49 36.25 1352.45 35.8549 1353.15 35.1517C1353.85 34.4484 1354.25 33.4946 1354.25 32.5C1354.25 30.8424 1353.59 29.2527 1352.42 28.0806C1351.25 26.9085 1349.66 26.25 1348 26.25H1338Z"
              />
            </svg>
          </Link>

          {/* main navigation */}
          <nav
            aria-label="Main"
            className="absolute left-[184px] top-[58px] h-[49px] w-[1070px] rounded-[15px] bg-[#f5f5f5]"
          >
            <ul className="text-[14px] leading-5">
              {navLinks.map((link) => (
                <li key={link.label} className={`absolute top-[17px] ${link.left}`}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </header>

        {/* ============================ BREADCRUMB ============================ */}
        <nav
          aria-label="Breadcrumb"
          className="absolute left-[80px] top-[138px] text-[17px] leading-6"
        >
          <Link href="/">Home</Link> / <Link href="/cart">Cart</Link> /{" "}
          <span aria-current="page" className="font-bold">
            Checkout
          </span>
        </nav>

        {/* ========================== SHIPPING FORM ========================== */}
        <form className="absolute left-[81px] top-[193px] h-[713px] w-[846px] rounded-[10px] bg-[#f5f4ef] px-5 pt-[37px]">
          {/* row 1 */}
          <div className="grid grid-cols-2 gap-x-[18px]">
            <Field id="fullName" label="Full Name" required starGap="ml-[5px]">
              <input
                id="fullName"
                name="fullName"
                type="text"
                required
                placeholder="Enter your full name"
                className={`${control} h-[39px]`}
              />
            </Field>
            <Field id="phone" label="Phone Number" required starGap="ml-[8px]">
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                placeholder="+977 98XXXXXXXX"
                className={`${control} h-[39px]`}
              />
            </Field>
          </div>

          {/* email */}
          <Field id="email" label="Email Address (optional)" className="mt-[18px]">
            <input
              id="email"
              name="email"
              type="email"
              placeholder="eg. kripa@gmail.com"
              className={`${control} h-[39px]`}
            />
          </Field>

          {/* address */}
          <Field id="address" label="Address" required starGap="ml-[6px]" className="mt-[18px]">
            <input
              id="address"
              name="address"
              type="text"
              required
              placeholder="Enter your full delivery address"
              className={`${control} h-[39px]`}
            />
          </Field>

          {/* province / city */}
          <div className="mt-[18px] grid grid-cols-2 gap-x-[18px]">
            <Field id="province" label="Province" required starGap="ml-[30px]">
              <div className="relative">
                <select
                  id="province"
                  name="province"
                  required
                  defaultValue=""
                  className={`${control} h-[46px] appearance-none`}
                >
                  <option value="" disabled>
                    Select your Province
                  </option>
                  {provinces.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
                <Caret className="left-[240px]" />
              </div>
            </Field>
            <Field id="city" label="City" required starGap="ml-[33px]">
              <div className="relative">
                <select
                  id="city"
                  name="city"
                  required
                  defaultValue=""
                  className={`${control} h-[46px] appearance-none`}
                >
                  <option value="" disabled>
                    Enter your City
                  </option>
                  {cities.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                <Caret className="left-[261px]" />
              </div>
            </Field>
          </div>

          {/* postal code / country */}
          <div className="mt-[18px] grid grid-cols-2 gap-x-[18px]">
            <Field
              id="postalCode"
              label="Postal Code"
              required
              starGap="ml-[8px]"
              className="mt-[3.5px]"
            >
              <input
                id="postalCode"
                name="postalCode"
                type="text"
                inputMode="numeric"
                required
                placeholder="eg. 44600"
                className={`${control} h-[39px]`}
              />
            </Field>
            <Field id="country" label="Country" required starGap="ml-[6px]">
              <div className="relative">
                <select
                  id="country"
                  name="country"
                  required
                  defaultValue="Nepal"
                  className={`${control} h-[46px] appearance-none`}
                >
                  <option value="Nepal">Nepal</option>
                </select>
                <Caret className="left-[183px]" />
              </div>
            </Field>
          </div>

          {/* delivery notice */}
          <div className="relative mt-[37px] h-[55px] w-[442px] rounded-[10px] bg-[#d1d5db]">
            <svg
              aria-hidden="true"
              viewBox="119 697 23 17"
              className="absolute left-[18px] top-[19px] h-[17px] w-[23px]"
              fill="#000"
            >
              <path d="M138.165 701.5H135.29V697.5H121.874C120.82 697.5 119.957 698.4 119.957 699.5V710.5H121.874C121.874 712.16 123.158 713.5 124.749 713.5C126.34 713.5 127.624 712.16 127.624 710.5H133.374C133.374 712.16 134.658 713.5 136.249 713.5C137.84 713.5 139.124 712.16 139.124 710.5H141.04V705.5L138.165 701.5ZM137.686 703L139.565 705.5H135.29V703H137.686ZM124.749 711.5C124.222 711.5 123.79 711.05 123.79 710.5C123.79 709.95 124.222 709.5 124.749 709.5C125.276 709.5 125.707 709.95 125.707 710.5C125.707 711.05 125.276 711.5 124.749 711.5ZM126.876 708.5C126.349 707.89 125.602 707.5 124.749 707.5C123.896 707.5 123.148 707.89 122.621 708.5H121.874V699.5H133.374V708.5H126.876ZM136.249 711.5C135.722 711.5 135.29 711.05 135.29 710.5C135.29 709.95 135.722 709.5 136.249 709.5C136.776 709.5 137.207 709.95 137.207 710.5C137.207 711.05 136.776 711.5 136.249 711.5Z" />
            </svg>
            <p className="absolute left-[69px] top-[5px] text-[12px] font-bold leading-[21px]">
              We deliver across all major locations in Nepal.
              <br />
              Your order will be safely shipped to your provided address.
            </p>
          </div>

          {/* save address */}
          <label className="mt-[37px] flex h-5 cursor-pointer items-center">
            <input type="checkbox" name="saveAddress" className="peer sr-only" />
            <span className="relative block h-5 w-5 shrink-0 border border-black/[0.33] peer-checked:[&>svg]:fill-black peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-primary">
              <svg
                aria-hidden="true"
                viewBox="103 772 16 16"
                className="absolute left-[1px] top-[1px] h-4 w-4 fill-[#e6e6e6]"
              >
                <path d="M109.333 784.167L105.167 780L106.342 778.817L109.333 781.808L112.496 778.646L115.658 775.483L116.833 776.667M116.833 772.5H105.167C104.242 772.5 103.5 773.242 103.5 774.167V785.833C103.5 786.275 103.676 786.699 103.988 787.012C104.301 787.324 104.725 787.5 105.167 787.5H116.833C117.275 787.5 117.699 787.324 118.012 787.012C118.324 786.699 118.5 786.275 118.5 785.833V774.167C118.5 773.725 118.324 773.301 118.012 772.988C117.699 772.676 117.275 772.5 116.833 772.5Z" />
              </svg>
            </span>
            <span className="ml-[11px] translate-y-px text-[14px] leading-5">
              Select this address for future orders
            </span>
          </label>

          {/* actions */}
          <div className="relative mt-[17px] h-[61px] w-[775px] bg-white">
            <Link
              href="/cart"
              className="absolute left-[5px] top-[7px] flex h-[47px] w-[153px] items-center rounded-[10px] bg-white pl-[14px]"
            >
              <svg
                aria-hidden="true"
                viewBox="120 829 21 17"
                className="h-[17px] w-[21px] shrink-0"
                fill="#000"
              >
                <path d="M140.25 837.5C140.25 837.699 140.171 837.889 140.03 838.03C139.89 838.171 139.699 838.25 139.5 838.25H123.583L129.776 844.34C129.918 844.479 129.999 844.669 130 844.868C130.002 845.067 129.925 845.259 129.785 845.401C129.645 845.543 129.455 845.623 129.256 845.625C129.057 845.627 128.866 845.549 128.724 845.41L121.226 838.036L121.221 838.031L121.215 838.026C121.145 837.954 121.09 837.87 121.053 837.777C121.016 837.684 120.998 837.585 121 837.485C121.002 837.385 121.024 837.287 121.065 837.195C121.105 837.104 121.164 837.022 121.236 836.953L128.724 829.59C128.794 829.521 128.877 829.466 128.969 829.429C129.06 829.392 129.158 829.374 129.256 829.374C129.355 829.375 129.452 829.395 129.543 829.434C129.633 829.472 129.716 829.528 129.785 829.598C129.854 829.669 129.908 829.752 129.945 829.843C129.982 829.934 130.001 830.032 130 830.131C129.999 830.229 129.979 830.327 129.941 830.417C129.902 830.508 129.846 830.59 129.776 830.659L123.583 836.75H139.5C139.699 836.75 139.89 836.829 140.03 836.969C140.171 837.11 140.25 837.301 140.25 837.5Z" />
              </svg>
              <span className="ml-[11px] text-[14px] font-bold leading-5">Back to cart</span>
            </Link>

            <button
              type="submit"
              className="absolute left-[560px] top-[5px] flex h-[51px] w-[210px] cursor-pointer items-center justify-between rounded-[8px] bg-black pl-[18px] pr-[20px] text-[14px] font-bold leading-5 text-white"
            >
              Continue to Delivery
              <svg
                aria-hidden="true"
                viewBox="830 829 21 17"
                className="h-[17px] w-[21px] shrink-0"
                fill="#fff"
              >
                <path d="M830.875 837.5C830.875 837.301 830.954 837.111 831.095 836.97C831.235 836.829 831.426 836.75 831.625 836.75H847.542L841.349 830.66C841.207 830.521 841.126 830.331 841.125 830.132C841.123 829.933 841.2 829.741 841.34 829.599C841.48 829.457 841.67 829.377 841.869 829.375C842.068 829.373 842.259 829.451 842.401 829.59L849.899 836.964L849.904 836.969L849.91 836.974C849.98 837.046 850.035 837.13 850.072 837.223C850.109 837.316 850.127 837.415 850.125 837.515C850.123 837.615 850.101 837.713 850.06 837.805C850.02 837.896 849.961 837.978 849.889 838.047L842.401 845.41C842.331 845.479 842.248 845.534 842.156 845.571C842.065 845.608 841.967 845.626 841.869 845.626C841.77 845.625 841.673 845.605 841.582 845.566C841.492 845.528 841.409 845.472 841.34 845.402C841.271 845.331 841.217 845.248 841.18 845.157C841.143 845.066 841.124 844.968 841.125 844.869C841.126 844.771 841.146 844.673 841.184 844.583C841.223 844.492 841.279 844.41 841.349 844.341L847.542 838.25H831.625C831.426 838.25 831.235 838.171 831.095 838.031C830.954 837.89 830.875 837.699 830.875 837.5Z" />
              </svg>
            </button>
          </div>
        </form>

        {/* =========================== ORDER SUMMARY =========================== */}
        <aside
          aria-label="Order summary"
          className="absolute left-[947px] top-[231px] h-[568px] w-[413px] rounded-[15px] bg-[#d9d9d9] px-[15px]"
        >
          <h2 className="mt-[15px] text-[21px] font-bold leading-7">Order Summary</h2>

          <div className="mt-[22px] flex h-4 items-center justify-between pr-[5px] text-[12px] leading-4">
            <span>3 items</span>
            <svg aria-hidden="true" viewBox="0 0 8 4" className="h-1 w-2" fill="#000">
              <path d="M0 0L3.96 3.96L7.92 0H0Z" />
            </svg>
          </div>

          {/* items */}
          <ul className="mt-[28px] flex flex-col gap-[22px]">
            {orderItems.map((item) => (
              <li key={item.name} className="flex h-[30px] items-start">
                <div className="h-[30px] w-[28px] shrink-0 rounded-[6px] bg-[#fafafa]" />
                <div className="ml-[14px]">
                  <p className={`-mt-px text-[14px] leading-[17px] ${item.nudge ? "pl-1" : ""}`}>
                    {item.name}
                  </p>
                  <p className="text-[12px] leading-4">Qty: {item.qty}</p>
                </div>
                <p className="ml-auto mr-[21px] w-min text-left text-[12px] leading-[15.5px]">
                  Rs. {item.price}
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-5 h-px bg-black/35" />

          {/* totals */}
          <dl className="mt-[23px] flex flex-col gap-3 pr-px text-[14px] leading-5">
            <div className="flex justify-between">
              <dt>Subtotal</dt>
              <dd>Rs. 6,900</dd>
            </div>
            <div className="flex justify-between">
              <dt>Vat(13%)</dt>
              <dd>Rs. 897</dd>
            </div>
            <div className="flex justify-between">
              <dt>Shipping</dt>
              <dd>Rs. 100</dd>
            </div>
          </dl>

          <div className="mt-[17px] h-px bg-black/35" />

          {/* shipping notice */}
          <div className="relative mt-6 h-[60px] w-full rounded-[10px] bg-[#d1d5db]">
            <svg
              aria-hidden="true"
              viewBox="981 659 42 31"
              className="absolute left-[19px] top-[15px] h-[31px] w-[42px]"
              fill="#000"
            >
              <path d="M1016.67 666.665H1011.17V659.332H985.499C983.482 659.332 981.832 660.982 981.832 662.999V683.165H985.499C985.499 686.209 987.955 688.665 990.999 688.665C994.042 688.665 996.499 686.209 996.499 683.165H1007.5C1007.5 686.209 1009.96 688.665 1013 688.665C1016.04 688.665 1018.5 686.209 1018.5 683.165H1022.17V673.999L1016.67 666.665ZM1015.75 669.415L1019.34 673.999H1011.17V669.415H1015.75ZM990.999 684.999C989.99 684.999 989.165 684.174 989.165 683.165C989.165 682.157 989.99 681.332 990.999 681.332C992.007 681.332 992.832 682.157 992.832 683.165C992.832 684.174 992.007 684.999 990.999 684.999ZM995.069 679.499C994.06 678.38 992.63 677.665 990.999 677.665C989.367 677.665 987.937 678.38 986.929 679.499H985.499V662.999H1007.5V679.499H995.069ZM1013 684.999C1011.99 684.999 1011.17 684.174 1011.17 683.165C1011.17 682.157 1011.99 681.332 1013 681.332C1014.01 681.332 1014.83 682.157 1014.83 683.165C1014.83 684.174 1014.01 684.999 1013 684.999Z" />
            </svg>
            <p className="absolute left-[90px] top-[9px] text-[12px] font-bold leading-[21px]">
              Free shipping on orders above Rs. 1500
              <br />
              Estimated delivery: 3-5 business days.
            </p>
          </div>

          {/* total */}
          <div className="mt-6 flex items-center justify-between pr-px text-[19px] font-bold leading-6">
            <span>Total</span>
            <span>Rs. 7,897</span>
          </div>
        </aside>
      </main>
    </div>
  );
}
