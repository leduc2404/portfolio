// Coarse operating record.
//
// This section is intentionally shallow: one rounded figure per line, no
// weekly series and no per-campaign ledger. Update `value`, `amount` and the
// bilingual label together; `amount` exists only for validation.
export const record = {
  updated: '10/2026',
  programs: [
    {
      id: 'binance-square',
      value: '$4,000+',
      amount: 4000,
      label: { vi: 'Binance Square · payout gộp đến nay', en: 'Binance Square · gross payouts to date' },
      note: { vi: 'Luỹ kế, làm tròn.', en: 'Cumulative, rounded.' },
    },
    {
      id: 'orbit-okx',
      value: '≈ $500',
      amount: 500,
      label: { vi: 'Orbit OKX · chiến dịch ngắn', en: 'Orbit OKX · short campaign' },
      note: { vi: 'Xấp xỉ, không nhân rộng.', en: 'Approximate, not annualised.' },
    },
    {
      id: 'airdrops',
      value: '≈ $2,200',
      amount: 2200,
      label: { vi: 'Airdrop & chiến dịch · 2024–2025', en: 'Airdrop & campaigns · 2024–2025' },
      note: { vi: 'Chỉ ghi tổng xấp xỉ.', en: 'Approximate total only.' },
    },
  ],
  footnote: {
    vi: 'Số liệu gộp, tự ghi nhận và làm tròn; không phải doanh thu từ khách hàng, không trừ chi phí hạ tầng và API. Airdrop chỉ công bố tổng xấp xỉ, không có bảng theo đợt; các con số được báo cáo riêng và không cộng dồn.',
    en: 'Gross, self-recorded and rounded figures; not client revenue, and infrastructure or API costs are not deducted. Airdrops are reported as one approximate total with no per-campaign table; figures are reported per programme and are not additive.',
  },
};
