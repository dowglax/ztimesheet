sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"ztsh/zprojects/test/integration/pages/ProjectList.gen",
	"ztsh/zprojects/test/integration/pages/ProjectObjectPage.gen"
], function (JourneyRunner, ProjectListGenerated, ProjectObjectPageGenerated) {
    'use strict';

    const runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('ztsh/zprojects') + '/test/flp.html#app-preview',
        pages: {
			onTheProjectListGenerated: ProjectListGenerated,
			onTheProjectObjectPageGenerated: ProjectObjectPageGenerated
        },
        async: true
    });

    return runner;
});

