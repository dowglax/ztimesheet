sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"ztsh/zuser/test/integration/pages/UserList.gen",
	"ztsh/zuser/test/integration/pages/UserObjectPage.gen"
], function (JourneyRunner, UserListGenerated, UserObjectPageGenerated) {
    'use strict';

    const runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('ztsh/zuser') + '/test/flp.html#app-preview',
        pages: {
			onTheUserListGenerated: UserListGenerated,
			onTheUserObjectPageGenerated: UserObjectPageGenerated
        },
        async: true
    });

    return runner;
});

