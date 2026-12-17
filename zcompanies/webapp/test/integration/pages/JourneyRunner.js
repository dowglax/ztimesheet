sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"ztsh/zcompanies/test/integration/pages/CompanyList.gen",
	"ztsh/zcompanies/test/integration/pages/CompanyObjectPage.gen"
], function (JourneyRunner, CompanyListGenerated, CompanyObjectPageGenerated) {
    'use strict';

    const runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('ztsh/zcompanies') + '/test/flp.html#app-preview',
        pages: {
			onTheCompanyListGenerated: CompanyListGenerated,
			onTheCompanyObjectPageGenerated: CompanyObjectPageGenerated
        },
        async: true
    });

    return runner;
});

