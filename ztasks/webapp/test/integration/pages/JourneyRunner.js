sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"ztsh/ztasks/test/integration/pages/TaskList.gen",
	"ztsh/ztasks/test/integration/pages/TaskObjectPage.gen"
], function (JourneyRunner, TaskListGenerated, TaskObjectPageGenerated) {
    'use strict';

    const runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('ztsh/ztasks') + '/test/flp.html#app-preview',
        pages: {
			onTheTaskListGenerated: TaskListGenerated,
			onTheTaskObjectPageGenerated: TaskObjectPageGenerated
        },
        async: true
    });

    return runner;
});

