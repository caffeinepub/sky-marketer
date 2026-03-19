import Time "mo:core/Time";
import Array "mo:core/Array";
import List "mo:core/List";

actor {
  type Lead = {
    name : Text;
    phone : Text;
    email : Text;
    businessType : Text;
    message : Text;
    timestamp : Time.Time;
  };

  let leads = List.empty<Lead>();

  public shared ({ caller }) func submitLead(name : Text, phone : Text, email : Text, businessType : Text, message : Text) : async () {
    let newLead : Lead = {
      name;
      phone;
      email;
      businessType;
      message;
      timestamp = Time.now();
    };
    leads.add(newLead);
  };

  public query ({ caller }) func getAllLeads() : async [Lead] {
    leads.toArray();
  };

  public query ({ caller }) func getLeadCount() : async Nat {
    leads.size();
  };
};
