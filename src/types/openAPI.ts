export interface CommonResponse {
  code: string;
  message: string;
}

export interface GenerateTokenRequest {
  client_id: string | undefined;
  client_secret: string | undefined;
}

export interface GenerateTokenResponse {
  code: string;
  message: string;
  data: GenerateTokenResponseData;
}

export interface GenerateTokenResponseData {
  token_type: string;
  access_token: string;
  expires_in: number;
  refresh_token: string;
  refresh_token_expires_in: number;
}

export interface GenerateDeeplinkOpenAPIRequest {
  token: string;
  deeplinkForm: GenerateDeeplinkOpenAPIForm;
  skipFacade: boolean;
}

export interface InquiryTransactionOpenAPIRequest {
  token: string;
  partnerTransactionParam: string | null;
}
export interface InquiryTransactionOpenAPIResponse extends CommonResponse {
  data: {
    txnRefId: string;
    bppTxnRefId: string;
    txnDateTime: string;
    txnStatus: string;
    paymentInfo: PaymentInfoInquiry;
    additionalInfo?: AdditionalInfo;
    partnerInfo: PartnerInfo;
  };
}
export interface PaymentInfoInquiry {
  partnerTxnRef: string;
  amount: number;
  ref1value: string;
  ref2value?: string;
  ref3value?: string;
  ref4value?: string;
}

export interface GenerateDeeplinkOpenAPIForm {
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
  compCode: string;
  amount: number;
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
  deeplinkUnsuccess?: string;
}

export interface GenerateDeeplinkOpenAPIResponse {
  status?: Status;
  appToAppDeeplinkUrl?: string;
  deeplinkUrl?: string;
  txnRefId?: string;
}

export interface Status {
  code: string;
  description: string;
}
