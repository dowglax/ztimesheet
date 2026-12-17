sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"ztsh/zaccessaccounts/test/integration/pages/AccessAccountList.gen",
	"ztsh/zaccessaccounts/test/integration/pages/AccessAccountObjectPage.gen"
], function (JourneyRunner, AccessAccountListGenerated, AccessAccountObjectPageGenerated) {
    'use strict';

    const runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('ztsh/zaccessaccounts') + '/test/flp.html#app-preview',
        pages: {
			onTheAccessAccountListGenerated: AccessAccountListGenerated,
			onTheAccessAccountObjectPageGenerated: AccessAccountObjectPageGenerated
        },
        async: true
    });

    return runner;
});

