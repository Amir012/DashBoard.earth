package com.dbe.dashboardearth.v2;

import android.os.Bundle
import android.os.PersistableBundle
import com.facebook.react.ReactActivity
import io.branch.rnbranch.RNBranchModule

class MainActivity : ReactActivity() {

    /**
     * Returns the name of the main component registered from JavaScript. This is used to schedule
     * rendering of the component.
     */
    override fun getMainComponentName(): String = "RnDiffApp"

    override fun onCreate(savedInstanceState: Bundle?, persistentState: PersistableBundle?) {
        super.onCreate(savedInstanceState, persistentState)

        RNBranchModule.initSession(intent.data, this)
    }
}