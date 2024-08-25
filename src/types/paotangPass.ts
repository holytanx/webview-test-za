// export interface CommonResponse {
//   code: string;
//   message: string;
// }

// export interface ExchangeTokenRequest {
//   appName: string;
//   clientID: string;
//   clientSecret: string;
//   code: string;
//   state: string;
//   redirectURI: string;
// }

// export interface ExchangeTokenResponse extends CommonResponse {
//   data: {
//     access_token: string;
//     id_token: string;
//     refresh_token: string;
//     scope: string;
//     token_type: string;
//     expires_in: number;
//   };
// }

// export interface GetCustomerProfileRequest {
//   appName: string,
//   accessToken: string
// }

// export interface GetCustomerProfileResponse extends CommonResponse {
//   data: {
//     cid?: string;
//     citizenCardInfo?: CitizenCardInfo;
//     title?: string;
//     fullNameTh?: FullNameTh;
//     fullNameEn?: FullNameEn;
//     birthDate?: string;
//     legalAddress?: LegalAddress;
//     mailingAddress?: MailingAddress;
//     officeAddress?: OfficeAddress;
//     workProfile?: WorkProfile;
//     email?: string;
//     mobileNo?: string;
//     engFirstName?: string;
//     engLastName?: string;
//     engMiddleName?: string;
//     gender?: string;
//     thaiFirstName?: string;
//     thaiLastName?: string;
//     thaiMiddleName?: string;
//     thaiTitle?: string;
//   };
// }

// export interface CitizenCardInfo {
//   birthDate: string;
//   cid: string;
//   engFirstName: string;
//   engLastName: string;
//   engMiddleName: string;
//   gender: string;
//   thaiFirstName: string;
//   thaiLastName: string;
//   thaiMiddleName: string;
//   thaiTitle: string;
// }

// export interface LegalAddress {
//   address: string;
//   country: string;
//   district: string;
//   districtCode: string;
//   phoneNo: string;
//   postalCode: string;
//   stateProv: string;
//   stateProvCode: string;
//   subDistrict: string;
//   subDistrictCode: string;
// }

// export interface MailingAddress {
//   address: string;
//   country: string;
//   district: string;
//   districtCode: string;
//   phoneNo: string;
//   postalCode: string;
//   stateProv: string;
//   stateProvCode: string;
//   subDistrict: string;
//   subDistrictCode: string;
// }

// export interface OfficeAddress {
//   officeName: string;
//   address: string;
//   country: string;
//   district: string;
//   districtCode: string;
//   phoneNo: string;
//   phoneExt: string;
//   postalCode: string;
//   stateProv: string;
//   stateProvCode: string;
//   subDistrict: string;
//   subDistrictCode: string;
// }

// export interface WorkProfile {
//   occupationCode: string;
//   occupationGroup: string;
//   occupationGroupValue: string;
//   occupationValue: string;
//   salary: string;
//   salaryValue: string;
//   subOccupationGroup: string;
//   subOccupationGroupValue: string;
// }

// export interface FullNameTh {
//   thaiFirstName: string;
//   thaiMiddleName: string;
//   thaiLastName: string;
// }

// export interface FullNameEn {
//   engFirstName: string;
//   engMiddleName: string;
//   engLastName: string;
// }