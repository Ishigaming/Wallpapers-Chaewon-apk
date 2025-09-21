package io.ionic.starter;

import android.content.Context;
import android.content.SharedPreferences;

import com.capacitorjs.plugins.toast.Toast;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

import org.json.JSONException;
import org.json.JSONObject;

@CapacitorPlugin(name = "MyCustomPlugin")
public class MyCustomPlugin extends Plugin {

  public static  final  String CAPACITOR_SHARED_PREFERENCES_NAME = "CapacitorStorage";

  @PluginMethod()
  public void execute(PluginCall call) throws JSONException {
    JSObject resp = new JSObject();
    System.out.println("LOG: FROM PLUGIN");

    SharedPreferences sharedPreferences = getContext().getSharedPreferences(CAPACITOR_SHARED_PREFERENCES_NAME, Context.MODE_PRIVATE);

    String userObject = sharedPreferences.getString("user", "none");
    if(userObject.equals("none")){
      call.reject("User not found");
      return;
     }

    JSONObject user = new JSONObject(userObject);
    String name = user.getString("name");
    if (name.isEmpty()) {
      call.reject("Name is empty");
      return;
    }

    Toast.show(getContext(), "Hello my dear user: " + name);
    resp.put("message", "Hello world");
    call.resolve(resp);
  }
}
