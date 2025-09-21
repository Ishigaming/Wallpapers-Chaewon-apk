package io.ionic.starter;

import android.os.Bundle;

import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
  @Override
  protected void onCreate(Bundle saveInstanceState){
    registerPlugin(MyCustomPlugin.class);
    super.onCreate(saveInstanceState);
  }
}
