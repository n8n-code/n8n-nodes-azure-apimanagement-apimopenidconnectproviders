import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureApimanagementApimopenidconnectprovidersApi implements ICredentialType {
        name = 'N8nDevAzureApimanagementApimopenidconnectprovidersApi';

        displayName = 'Azure Apimanagement Apimopenidconnectproviders API';

        icon: Icon = { light: 'file:../nodes/AzureApimanagementApimopenidconnectproviders/azure-apimanagement-apimopenidconnectproviders.png', dark: 'file:../nodes/AzureApimanagementApimopenidconnectproviders/azure-apimanagement-apimopenidconnectproviders.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure Apimanagement Apimopenidconnectproviders API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
