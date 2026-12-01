import { Tailwind, Document, Hr, Row, Column, Text, Spacer, Logo, DocumentTitle, DocumentNumber,
  DocumentDate, Atcud, StatusBadge, Customer, Issuer, Payment, Items, Totals, Notes, AmountInWords,
  BankAccounts, LegalNotes, PageNumber, CopyLabel } from "@veroao/invoice"

// Factura da DOT Viagens: branco e laranja, uma coluna de leitura, o total em destaque.
export default function DotViagens() {
  return (
    <Tailwind config={{ theme: { extend: { colors: { brand: "#C2410C", accent: "#EF5900", ink: "#262820", cream: "#FAF9F6", line: "#E8E9E3", muted: "#5C6058" } } } }}>
      <Document className="bg-white px-12 pt-10 text-[10px] text-ink">
        <Hr className="mb-6 border-t-4 border-accent" />
        <Row className="items-start justify-between">
          <Logo className="h-12" />
          <Column className="items-end">
            <DocumentTitle className="text-2xl font-bold uppercase text-brand" />
            <DocumentNumber className="mt-1 text-sm font-semibold" />
            <DocumentDate className="mt-1 text-muted" />
          </Column>
        </Row>

        <Row className="mt-6 items-center justify-between">
          <StatusBadge className="text-[9px] font-bold uppercase text-brand" />
          <CopyLabel className="text-[9px] font-semibold uppercase text-muted" />
        </Row>

        <Row className="mt-3 gap-4">
          <Customer
            className="flex-1 border border-line bg-cream p-4 rounded-lg"
            labelClassName="mb-1 text-[8px] font-bold uppercase tracking-wider text-brand"
            nameClassName="text-sm font-bold"
          />
          <Issuer
            className="flex-1 p-4"
            labelClassName="mb-1 text-[8px] font-bold uppercase tracking-wider text-brand"
            nameClassName="text-sm font-bold"
          />
        </Row>

        <Items
          className="mt-6"
          headerClassName="bg-ink px-2 py-2 text-white font-semibold uppercase text-[8px] tracking-wider"
          rowClassName="border-b border-line px-2 py-2 even:bg-cream"
          detailsClassName="text-muted text-[8px]"
        />

        <Row className="mt-5 items-start justify-between gap-6">
          <Column className="flex-1">
            <AmountInWords className="text-muted" labelClassName="font-bold uppercase text-[8px] tracking-wider text-brand" />
            <Payment className="mt-3" labelClassName="font-bold uppercase text-[8px] tracking-wider text-brand" />
            <Notes className="mt-3" labelClassName="font-bold uppercase text-[8px] tracking-wider text-brand" />
          </Column>
          <Totals
            className="w-1/2"
            rowClassName="border-b border-line"
            totalRowClassName="bg-brand text-white"
            totalClassName="text-lg font-bold"
          />
        </Row>

        <Spacer className="h-4" />
        <Text className="text-xs font-bold text-brand">Obrigado por viajar com a DOT.</Text>
        <BankAccounts className="mt-3" labelClassName="font-bold uppercase text-[8px] tracking-wider text-brand" />
        <LegalNotes className="mt-4 text-[8px] text-muted" />
        <PageNumber className="mt-2 text-right text-[8px] text-muted" />
      </Document>
    </Tailwind>
  )
}