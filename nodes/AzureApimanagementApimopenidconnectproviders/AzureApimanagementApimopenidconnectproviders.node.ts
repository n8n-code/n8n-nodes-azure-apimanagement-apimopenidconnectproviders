import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureApimanagementApimopenidconnectproviders implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure Apimanagement Apimopenidconnectproviders',
                name: 'N8nDevAzureApimanagementApimopenidconnectproviders',
                icon: { light: 'file:./azure-apimanagement-apimopenidconnectproviders.png', dark: 'file:./azure-apimanagement-apimopenidconnectproviders.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Use REST APIs to manage OpenId Connect Provider entities in Azure API Management.',
                defaults: { name: 'Azure Apimanagement Apimopenidconnectproviders' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureApimanagementApimopenidconnectprovidersApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
