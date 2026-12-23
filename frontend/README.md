# AirVault Frontend

The React frontend for AirVault, the digital commerce platform for Advanced Air
Parts Pty Ltd. The business distributes HVAC spare parts to licensed Australian
tradespeople from Guildford, NSW 2161.

The shared layout component task has no backend API integration. The company
phone number has not been supplied; the sticky call control opens the business
details modal until a number is configured. The verified ABN is **47 646 966
967**, listed by the [Australian Business Register](https://abr.business.gov.au/ABN/View?abn=47646966967).

## Stack and scripts

- React 19
- Vite 8
- Tailwind CSS 4 (`@tailwindcss/vite`)
- Oxlint

From `frontend/`:

```sh
npm install
npm run dev
npm run lint
npm run build
npm run preview
```

Run `npm run build` before `npm run preview`.

## Component structure

```text
src/
  components/
    layout/
      Footer.jsx
      Header.jsx
      StickyCallButton.jsx
    ui/
      Button.jsx
      Input.jsx
      Modal.jsx
  config/
    business.js
  App.jsx
  index.css
  main.jsx
```

`src/config/business.js` contains company identity, ABN, phone, and navigation
configuration. Add the verified business phone there to enable the `tel:` link.
Navigation currently uses in-page anchors because the starter project has no
client-side routing dependency.

### Component APIs

- **Header:** accepts a logo URL or React element, `brandName`,
  `navigationLinks` (`{ label, href }[]`), `activeRoute`, CTA label/destination,
  and `className`.
- **Footer:** accepts brand and business identity, description, navigation,
  ABN, location, and optional phone/email contact details.
- **Button:** supports `primary`, `secondary`, `outline`, `ghost`, and `danger`
  variants; `sm`, `md`, and `lg` sizes; loading/disabled states, icons, links,
  full width, and custom classes.
- **Input:** uses native input types and supports labels, helper/error text,
  icons, required/disabled states, controlled or uncontrolled values, and
  standard input event props.
- **Modal:** controlled with `isOpen` and `onClose`; supports an optional title,
  description, and custom children.
- **StickyCallButton:** accepts a configurable `phoneNumber`; without one, the
  in-app control opens the business details modal instead of using a fake
  number.

Tailwind is imported in `src/index.css`; Vite applies the Tailwind plugin from
`vite.config.js`.
