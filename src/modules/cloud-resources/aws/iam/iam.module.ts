import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { ClientAccountService } from '../client-account/client-account.service'
import { IAMSamlProviderServiceService } from '@modules/cloud-resources/aws/iam/iam-saml-provider.service'
import { IAMPolicyService } from '@modules/cloud-resources/aws/iam/iam-policy.service'
import { IAMOpenIdConnectProviderService } from '@modules/cloud-resources/aws/iam/iam-open-id-connect-provider.service'
import { IAMRoleService } from '@modules/cloud-resources/aws/iam/iam-role.service'
import { IAMInstanceProfileService } from '@modules/cloud-resources/aws/iam/iam-instance-profile.service'
import { IAMServerCertificateService } from '@modules/cloud-resources/aws/iam/iam-server-certificate.service'
import { IAMVirtualMfaDeviceService } from '@modules/cloud-resources/aws/iam/iam-virtual-mfa-device.service'

@Module({
  imports: [SecurityModule],
  providers: [
    ClientAccountService,
    IAMPolicyService,
    IAMRoleService,
    IAMInstanceProfileService,
    IAMServerCertificateService,
    IAMVirtualMfaDeviceService,
    IAMOpenIdConnectProviderService,
    IAMSamlProviderServiceService,
  ],
  exports: [
    IAMPolicyService,
    IAMRoleService,
    IAMInstanceProfileService,
    IAMServerCertificateService,
    IAMVirtualMfaDeviceService,
    IAMOpenIdConnectProviderService,
    IAMSamlProviderServiceService,
  ],
})
export class IAMModule {}
