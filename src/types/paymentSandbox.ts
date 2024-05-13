export interface CommonResponse {
  code: string;
  message: string;
}

export interface GenerateDeeplinkRequest {
  partnerTxnCreatedDt: string;
  txnSessionValidUntil: string;
  paymentInfo: PaymentInfo;
  additionalInfo?: AdditionalInfo;
  partnerInfo: PartnerInfo;
}

export interface PaymentInfo {
  billerId: string;
  paymentMethod: string;
  partnerTxnRef: string;
  amount: Number;
  ref1value: string;
  ref2value?: string;
  ref3value?: string;
  ref4value?: string;
}

export interface AdditionalInfo {
  additionalInfo1?: string;
  additionalInfo2?: string;
  additionalInfo3?: string;
  additionalInfo4?: string;
  additionalInfo5?: string;
  additionalInfo6?: string;
  additionalInfo7?: string;
  additionalInfo8?: string;
  subMerchantName?: string;
}

export interface PartnerInfo {
  deeplink: string;
}

export interface GenerateDeeplinkResponse {
  appToAppDeeplinkUrl: string;
  deeplinkUrl: string;
  txnRefId: string;
}
