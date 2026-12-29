(function () {
  'use strict';
  var cfg = (typeof window!=='undefined'&&window.__EL_TITSH_PRESENTATION_CONFIG__)||{};
  var dictionary = {"Select Your Firmware":"\u0627\u062e\u062a\u0627\u0631 \u0625\u0635\u062f\u0627\u0631 \u0627\u0644\u0646\u0638\u0627\u0645","GoldHEN Multi FW":"\u062a\u0639\u062f\u064a\u0644 \u0627\u064a \u0633\u0648\u0641\u062a \u062d\u062a\u064a 14.02","5.05 FW v2.5":"\u0646\u0638\u0627\u0645 5.05 \u00b7 \u0646\u0633\u062e\u0629 2.5","6.72 FW v3.0":"\u0646\u0638\u0627\u0645 6.72 \u00b7 \u0646\u0633\u062e\u0629 3.0","6.72 FW GoldHEN":"\u062c\u0648\u0644\u062f \u0647\u064a\u0646 \u0644\u0646\u0638\u0627\u0645 6.72","9.00 FW v3.0":"\u0646\u0638\u0627\u0645 9.00 \u00b7 \u0646\u0633\u062e\u0629 3.0","9.00 FW GoldHEN":"\u062c\u0648\u0644\u062f \u0647\u064a\u0646 \u0644\u0646\u0638\u0627\u0645 9.00","Restore Host":"\u0627\u0633\u062a\u0639\u0627\u062f\u0629 \u0627\u0644\u0648\u0627\u062c\u0647\u0629","Return":"\u0631\u062c\u0648\u0639","Return to Main Menu":"\u0627\u0644\u0639\u0648\u062f\u0629 \u0644\u0644\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0631\u0626\u064a\u0633\u064a\u0629","Main Payloads":"\u0623\u062f\u0648\u0627\u062a \u0627\u0644\u062a\u0634\u063a\u064a\u0644 \u0627\u0644\u0631\u0626\u064a\u0633\u064a\u0629","Payloads":"\u0623\u062f\u0648\u0627\u062a \u0627\u0644\u062a\u0634\u063a\u064a\u0644","Online Payloads":"\u0623\u062f\u0648\u0627\u062a \u0627\u0644\u062a\u0634\u063a\u064a\u0644 \u0639\u0628\u0631 \u0627\u0644\u0625\u0646\u062a\u0631\u0646\u062a","Linux Payloads":"\u0623\u062f\u0648\u0627\u062a \u0644\u064a\u0646\u0643\u0633","Linux Loaders":"\u062a\u0634\u063a\u064a\u0644 \u0644\u064a\u0646\u0643\u0633","Linux Loaders Menu":"\u0642\u0627\u0626\u0645\u0629 \u0644\u064a\u0646\u0643\u0633","Games Mods":"\u062a\u0639\u062f\u064a\u0644\u0627\u062a \u0627\u0644\u0623\u0644\u0639\u0627\u0628","Games-Mods":"\u062a\u0639\u062f\u064a\u0644\u0627\u062a \u0627\u0644\u0623\u0644\u0639\u0627\u0628","Games-Mods (Online)":"\u062a\u0639\u062f\u064a\u0644\u0627\u062a \u0627\u0644\u0623\u0644\u0639\u0627\u0628 \u0639\u0628\u0631 \u0627\u0644\u0625\u0646\u062a\u0631\u0646\u062a","Games Mods (Hosted Online)":"\u062a\u0639\u062f\u064a\u0644\u0627\u062a \u0627\u0644\u0623\u0644\u0639\u0627\u0628 \u0623\u0648\u0646\u0644\u0627\u064a\u0646","Pass =":"\u0646\u062c\u0627\u062d =","Fail =":"\u0641\u0634\u0644 =","Backup and Restore":"\u0627\u0644\u0646\u0633\u062e \u0627\u0644\u0627\u062d\u062a\u064a\u0627\u0637\u064a \u0648\u0627\u0644\u0627\u0633\u062a\u0639\u0627\u062f\u0629","Bin Loader":"\u0645\u062d\u0645\u0651\u0644 \u0627\u0644\u0645\u0644\u0641\u0627\u062a","Game-Dumper":"\u0646\u0633\u062e \u0627\u0644\u0623\u0644\u0639\u0627\u0628","Update-Dumper":"\u0646\u0633\u062e \u0627\u0644\u062a\u062d\u062f\u064a\u062b\u0627\u062a","SGU-Dumper":"\u0646\u0633\u062e \u0627\u0644\u0644\u0639\u0628\u0629 \u0648\u0627\u0644\u062a\u062d\u062f\u064a\u062b \u0645\u0646\u0641\u0635\u0644\u064a\u0646","MGU-Dumper":"\u0646\u0633\u062e \u0627\u0644\u0644\u0639\u0628\u0629 \u0648\u0627\u0644\u062a\u062d\u062f\u064a\u062b \u0645\u0639\u064b\u0627","Dump Game Only":"\u0646\u0633\u062e \u0627\u0644\u0644\u0639\u0628\u0629 \u0641\u0642\u0637","Dump Update Only":"\u0646\u0633\u062e \u0627\u0644\u062a\u062d\u062f\u064a\u062b \u0641\u0642\u0637","Dump Game + Update":"\u0646\u0633\u062e \u0627\u0644\u0644\u0639\u0628\u0629 \u0648\u0627\u0644\u062a\u062d\u062f\u064a\u062b","Dump G. + U. Merged":"\u062f\u0645\u062c \u0627\u0644\u0644\u0639\u0628\u0629 \u0648\u0627\u0644\u062a\u062d\u062f\u064a\u062b","Enable Updates":"\u062a\u0641\u0639\u064a\u0644 \u0627\u0644\u062a\u062d\u062f\u064a\u062b\u0627\u062a","Disable Updates":"\u0625\u064a\u0642\u0627\u0641 \u0627\u0644\u062a\u062d\u062f\u064a\u062b\u0627\u062a","Remote Play":"\u0627\u0644\u0644\u0639\u0628 \u0639\u0646 \u0628\u064f\u0639\u062f","Active Remote Play":"\u062a\u0641\u0639\u064a\u0644 \u0627\u0644\u0644\u0639\u0628 \u0639\u0646 \u0628\u064f\u0639\u062f","Fan Threshold":"\u062f\u0631\u062c\u0629 \u062a\u0634\u063a\u064a\u0644 \u0627\u0644\u0645\u0631\u0648\u062d\u0629","Modify PS4 FAN Speed":"\u0636\u0628\u0637 \u0633\u0631\u0639\u0629 \u0645\u0631\u0648\u062d\u0629 PS4","Avatar Backup":"\u0646\u0633\u062e \u0627\u0644\u0635\u0648\u0631 \u0627\u0644\u0634\u062e\u0635\u064a\u0629 \u0627\u062d\u062a\u064a\u0627\u0637\u064a\u064b\u0627","Avatar Restore":"\u0627\u0633\u062a\u0639\u0627\u062f\u0629 \u0627\u0644\u0635\u0648\u0631 \u0627\u0644\u0634\u062e\u0635\u064a\u0629","DB Backup":"\u0646\u0633\u062e \u0642\u0627\u0639\u062f\u0629 \u0627\u0644\u0628\u064a\u0627\u0646\u0627\u062a","DB Restore":"\u0627\u0633\u062a\u0639\u0627\u062f\u0629 \u0642\u0627\u0639\u062f\u0629 \u0627\u0644\u0628\u064a\u0627\u0646\u0627\u062a","Database Backup":"\u0646\u0633\u062e \u0642\u0627\u0639\u062f\u0629 \u0627\u0644\u0628\u064a\u0627\u0646\u0627\u062a","Database Restore":"\u0627\u0633\u062a\u0639\u0627\u062f\u0629 \u0642\u0627\u0639\u062f\u0629 \u0627\u0644\u0628\u064a\u0627\u0646\u0627\u062a","HDD Upgrade Backup":"\u0646\u0633\u062e \u0628\u064a\u0627\u0646\u0627\u062a \u0627\u0644\u0642\u0631\u0635","HDD Upgrade Restore":"\u0627\u0633\u062a\u0639\u0627\u062f\u0629 \u0628\u064a\u0627\u0646\u0627\u062a \u0627\u0644\u0642\u0631\u0635","Save Data Backup":"\u0646\u0633\u062e \u0628\u064a\u0627\u0646\u0627\u062a \u0627\u0644\u062d\u0641\u0638","Save Data Restore":"\u0627\u0633\u062a\u0639\u0627\u062f\u0629 \u0628\u064a\u0627\u0646\u0627\u062a \u0627\u0644\u062d\u0641\u0638","Trophy Backup":"\u0646\u0633\u062e \u0627\u0644\u062c\u0648\u0627\u0626\u0632","Trophy Restore":"\u0627\u0633\u062a\u0639\u0627\u062f\u0629 \u0627\u0644\u062c\u0648\u0627\u0626\u0632","Offline Cache Backup":"\u0646\u0633\u062e \u0645\u0644\u0641\u0627\u062a \u0627\u0644\u062a\u0634\u063a\u064a\u0644 \u062f\u0648\u0646 \u0625\u0646\u062a\u0631\u0646\u062a","Offline Cache Restore":"\u0627\u0633\u062a\u0639\u0627\u062f\u0629 \u0645\u0644\u0641\u0627\u062a \u0627\u0644\u062a\u0634\u063a\u064a\u0644 \u062f\u0648\u0646 \u0625\u0646\u062a\u0631\u0646\u062a","History Blocker":"\u0625\u064a\u0642\u0627\u0641 \u0633\u062c\u0644 \u0627\u0644\u0645\u062a\u0635\u0641\u062d","Parental Controls":"\u0627\u0644\u0631\u0642\u0627\u0628\u0629 \u0627\u0644\u0623\u0628\u0648\u064a\u0629","Kernel Dumper":"\u0646\u0633\u062e \u0627\u0644\u0646\u0648\u0627\u0629","Module Dumper":"\u0646\u0633\u062e \u0627\u0644\u0648\u062d\u062f\u0629","PS4 Trainer Web":"\u0645\u0648\u0642\u0639 \u0645\u062f\u0631\u0628 PS4","Web-Activator":"\u062a\u0641\u0639\u064a\u0644 \u0627\u0644\u062d\u0633\u0627\u0628","Exit IDU":"\u062e\u0631\u0648\u062c \u0645\u0646 \u0648\u0636\u0639 IDU","Disable ASLR":"\u0625\u064a\u0642\u0627\u0641 ASLR","Spoof Firmware":"\u062a\u063a\u064a\u064a\u0631 \u0631\u0642\u0645 \u0625\u0635\u062f\u0627\u0631 \u0627\u0644\u0646\u0638\u0627\u0645 \u0627\u0644\u0638\u0627\u0647\u0631","Permanent UART":"UART \u062f\u0627\u0626\u0645","For Donations (Only in Cryptocurrencies)":"\u0627\u0644\u062a\u0628\u0631\u0639 \u0644\u0644\u0645\u0634\u0631\u0648\u0639 \u0627\u0644\u0623\u0635\u0644\u064a","Donate with Bitcoin (BTC):":"\u0627\u0644\u062a\u0628\u0631\u0639 \u0644\u0644\u0645\u0634\u0631\u0648\u0639 \u0627\u0644\u0623\u0635\u0644\u064a \u0628\u0628\u064a\u062a\u0643\u0648\u064a\u0646 (BTC):","Donate with Ethereum (ETH):":"\u0627\u0644\u062a\u0628\u0631\u0639 \u0644\u0644\u0645\u0634\u0631\u0648\u0639 \u0627\u0644\u0623\u0635\u0644\u064a \u0628\u0625\u064a\u062b\u0631\u064a\u0648\u0645 (ETH):","If you like my work you can support me with a donation.":"\u062f\u0639\u0645 \u0627\u0644\u0645\u0634\u0631\u0648\u0639 \u0627\u0644\u0623\u0635\u0644\u064a","Only for PS4 with Firmware 5.05 and 7.00 to 14.02":"\u0645\u062e\u0635\u0635 \u0644\u0623\u062c\u0647\u0632\u0629 PS4 \u0628\u0646\u0638\u0627\u0645 5.05 \u0648\u0645\u0646 7.00 \u0625\u0644\u0649 14.02","Starting Cache Installation...":"\u062c\u0627\u0631\u064d \u0628\u062f\u0621 \u062a\u062b\u0628\u064a\u062a \u0645\u0644\u0641\u0627\u062a \u0627\u0644\u062a\u0634\u063a\u064a\u0644 \u062f\u0648\u0646 \u0625\u0646\u062a\u0631\u0646\u062a","Cache Installed Successfully \u2714":"\u062a\u0645 \u062a\u062b\u0628\u064a\u062a \u0645\u0644\u0641\u0627\u062a \u0627\u0644\u062a\u0634\u063a\u064a\u0644 \u0628\u0646\u062c\u0627\u062d \u2713","Now Close And Re-Open Your Browser ...":"\u0627\u0642\u0641\u0644 \u0627\u0644\u0645\u062a\u0635\u0641\u062d \u0648 \u0627\u0641\u062a\u062d\u0647 \u062a\u0627\u0646\u064a","Error Installing Cache! - Clear and Re-Open Your Browser ...":"\u062d\u062f\u062b \u062e\u0637\u0623 \u0623\u062b\u0646\u0627\u0621 \u062a\u062b\u0628\u064a\u062a \u0627\u0644\u0645\u0644\u0641\u0627\u062a. \u0627\u0645\u0633\u062d \u0628\u064a\u0627\u0646\u0627\u062a \u0627\u0644\u0645\u062a\u0635\u0641\u062d \u0648\u0627\u0641\u062a\u062d\u0647 \u062a\u0627\u0646\u064a","Content not Found! - Clear Browser Data and Re-Install Cache ...":"\u0627\u0644\u0645\u0644\u0641\u0627\u062a \u0645\u0634 \u0645\u0648\u062c\u0648\u062f\u0629. \u0627\u0645\u0633\u062d \u0628\u064a\u0627\u0646\u0627\u062a \u0627\u0644\u0645\u062a\u0635\u0641\u062d \u0648\u0623\u0639\u062f \u062a\u062b\u0628\u064a\u062a \u0645\u0644\u0641\u0627\u062a \u0627\u0644\u062a\u0634\u063a\u064a\u0644","Failed to Load! - Restart your Console.":"\u0641\u0634\u0644 \u0627\u0644\u062a\u062d\u0645\u064a\u0644. \u0623\u0639\u062f \u062a\u0634\u063a\u064a\u0644 \u0627\u0644\u062c\u0647\u0627\u0632","Wait a Moment...":"\u0627\u0646\u062a\u0638\u0631 \u0644\u062d\u0638\u0629...","This will take a time between 20 and 40 seconds ...":"\u0642\u062f \u062a\u0633\u062a\u063a\u0631\u0642 \u0627\u0644\u0639\u0645\u0644\u064a\u0629 \u0645\u0646 \u0662\u0660 \u0625\u0644\u0649 \u0664\u0660 \u062b\u0627\u0646\u064a\u0629...","Disabling Updates ...":"\u062c\u0627\u0631\u064d \u0625\u064a\u0642\u0627\u0641 \u0627\u0644\u062a\u062d\u062f\u064a\u062b\u0627\u062a...","Enabling Updates ...":"\u062c\u0627\u0631\u064d \u062a\u0641\u0639\u064a\u0644 \u0627\u0644\u062a\u062d\u062f\u064a\u062b\u0627\u062a...","Spoofing Firmware ...":"\u062c\u0627\u0631\u064d \u062a\u0639\u062f\u064a\u0644 \u0631\u0642\u0645 \u0625\u0635\u062f\u0627\u0631 \u0627\u0644\u0646\u0638\u0627\u0645 \u0627\u0644\u0638\u0627\u0647\u0631...","Disable System Updates":"\u0625\u064a\u0642\u0627\u0641 \u062a\u062d\u062f\u064a\u062b\u0627\u062a \u0627\u0644\u0646\u0638\u0627\u0645","Enable System Updates":"\u062a\u0641\u0639\u064a\u0644 \u062a\u062d\u062f\u064a\u062b\u0627\u062a \u0627\u0644\u0646\u0638\u0627\u0645","Enable/Disable Browser History.":"\u062a\u0641\u0639\u064a\u0644 \u0623\u0648 \u0625\u064a\u0642\u0627\u0641 \u0633\u062c\u0644 \u0627\u0644\u0645\u062a\u0635\u0641\u062d","Dump Games to USB Drive":"\u0646\u0633\u062e \u0627\u0644\u0623\u0644\u0639\u0627\u0628 \u0625\u0644\u0649 \u0648\u062d\u062f\u0629 USB","Dump Game Only to USB Drive":"\u0646\u0633\u062e \u0627\u0644\u0644\u0639\u0628\u0629 \u0641\u0642\u0637 \u0625\u0644\u0649 USB","Dump Update Only to USB Drive":"\u0646\u0633\u062e \u0627\u0644\u062a\u062d\u062f\u064a\u062b \u0641\u0642\u0637 \u0625\u0644\u0649 USB","Dump Merged Game and Update to USB Drive":"\u0646\u0633\u062e \u0627\u0644\u0644\u0639\u0628\u0629 \u0648\u0627\u0644\u062a\u062d\u062f\u064a\u062b \u0645\u0639\u064b\u0627 \u0625\u0644\u0649 USB","Dump Separate Game and Update to USB Drive":"\u0646\u0633\u062e \u0627\u0644\u0644\u0639\u0628\u0629 \u0648\u0627\u0644\u062a\u062d\u062f\u064a\u062b \u0645\u0646\u0641\u0635\u0644\u064a\u0646 \u0625\u0644\u0649 USB","Create a Backup of the Database and Users to a USB Drive":"\u0646\u0633\u062e \u0642\u0627\u0639\u062f\u0629 \u0627\u0644\u0628\u064a\u0627\u0646\u0627\u062a \u0648\u0627\u0644\u0645\u0633\u062a\u062e\u062f\u0645\u064a\u0646 \u0625\u0644\u0649 USB","Restore a Backup of the Database and Users from a USB Drive":"\u0627\u0633\u062a\u0639\u0627\u062f\u0629 \u0646\u0633\u062e\u0629 \u0642\u0627\u0639\u062f\u0629 \u0627\u0644\u0628\u064a\u0627\u0646\u0627\u062a \u0648\u0627\u0644\u0645\u0633\u062a\u062e\u062f\u0645\u064a\u0646 \u0645\u0646 USB","Transfer Installed Games to USB Drive in exFAT":"\u0646\u0642\u0644 \u0627\u0644\u0623\u0644\u0639\u0627\u0628 \u0627\u0644\u0645\u062b\u0628\u062a\u0629 \u0625\u0644\u0649 \u0648\u062d\u062f\u0629 USB","Dump a Console Kernel to a USB Drive":"\u0646\u0633\u062e \u0627\u0644\u0646\u0648\u0627\u0629 \u0625\u0644\u0649 USB","Dump a Kernel Module to a USB Drive":"\u0646\u0633\u062e \u0627\u0644\u0648\u062d\u062f\u0629 \u0625\u0644\u0649 USB","Activate Your User Account from the Console Browser":"\u062a\u0641\u0639\u064a\u0644 \u062d\u0633\u0627\u0628 \u0627\u0644\u0645\u0633\u062a\u062e\u062f\u0645 \u0645\u0646 \u0627\u0644\u0645\u062a\u0635\u0641\u062d","Disable IDU Mode if you have activated it by mistake":"\u0625\u064a\u0642\u0627\u0641 \u0648\u0636\u0639 IDU","Enable Some Debugging Functions Available on TestKit":"\u062a\u0641\u0639\u064a\u0644 \u0623\u062f\u0648\u0627\u062a \u0627\u0644\u062a\u0635\u062d\u064a\u062d","Disables the ASLR (Address space layout randomization)":"\u0625\u064a\u0642\u0627\u0641 ASLR","Access this console Through FTP (Be careful what you do)":"\u0627\u0644\u0648\u0635\u0648\u0644 \u0625\u0644\u0649 \u0627\u0644\u062c\u0647\u0627\u0632 \u0639\u0628\u0631 FTP (\u0628\u062d\u0630\u0631)","Identify the Southbridge of your Console for the Linux Installation":"\u0627\u0644\u062a\u0639\u0631\u0641 \u0639\u0644\u0649 \u0645\u0643\u0648\u0651\u0646 Southbridge","Renames (fake) RIFs to (free) RIFs":"\u0625\u0639\u0627\u062f\u0629 \u062a\u0633\u0645\u064a\u0629 \u0645\u0644\u0641\u0627\u062a RIF","PS4 Trainer Website (Follow Instructions There)":"\u0645\u0648\u0642\u0639 \u0645\u062f\u0631\u0628 PS4","Required to Activate Cheats Through the PS4 Trainer Website":"\u0645\u0637\u0644\u0648\u0628 \u0644\u062a\u0641\u0639\u064a\u0644 \u062e\u064a\u0627\u0631\u0627\u062a \u062a\u0639\u062f\u064a\u0644 \u0627\u0644\u0623\u0644\u0639\u0627\u0628","Parental Controls Passcode Notification - if shows 0000 that means passcode is not set":"\u0625\u0634\u0639\u0627\u0631 \u0631\u0645\u0632 \u0627\u0644\u0631\u0642\u0627\u0628\u0629 \u0627\u0644\u0623\u0628\u0648\u064a\u0629\u061b 0000 \u064a\u0639\u0646\u064a \u0639\u062f\u0645 \u062a\u0639\u064a\u064a\u0646 \u0631\u0645\u0632","Restore a Host to User\u2019s Guide without using DNS":"\u0627\u0633\u062a\u0639\u0627\u062f\u0629 \u0627\u0644\u0648\u0627\u062c\u0647\u0629 \u0625\u0644\u0649 \u062f\u0644\u064a\u0644 \u0627\u0644\u0645\u0633\u062a\u062e\u062f\u0645","Restore a Host to User&#8217;s Guide without using DNS":"\u0627\u0633\u062a\u0639\u0627\u062f\u0629 \u0627\u0644\u0648\u0627\u062c\u0647\u0629 \u0625\u0644\u0649 \u062f\u0644\u064a\u0644 \u0627\u0644\u0645\u0633\u062a\u062e\u062f\u0645","Jailbreak":"\u062a\u0639\u062f\u064a\u0644 \u0627\u0644\u0646\u0638\u0627\u0645","Whos that Southbridge":"\u0645\u0639\u0631\u0641\u0629 \u0646\u0648\u0639 Southbridge","SaSa Edition":"\u062a\u0639\u062f\u064a\u0644\u0629 \u0639\u0627\u062f\u0644 \u0627\u0644\u0644\u0627\u0648\u0646\u062f\u064a","Adel El Lawendy Edition":"\u062a\u0639\u062f\u064a\u0644\u0629 \u0639\u0627\u062f\u0644 \u0627\u0644\u0644\u0627\u0648\u0646\u062f\u064a - SaSa","RIF Renamer":"\u0625\u0639\u0627\u062f\u0629 \u062a\u0633\u0645\u064a\u0629 RIF","WebRTE":"WebRTE","Linux USB":"\u0644\u064a\u0646\u0643\u0633 \u0639\u0628\u0631 USB","Fail":"\u0641\u0634\u0644","Pass":"\u0646\u062c\u0627\u062d","Loading... Please Wait":"\u062c\u0627\u0631\u064d \u0627\u0644\u062a\u062d\u0645\u064a\u0644\u060c \u064a\u0631\u062c\u0649 \u0627\u0644\u0627\u0646\u062a\u0638\u0627\u0631...","Loading Payload... Please Wait !!!":"\u062c\u0627\u0631\u064d \u0627\u0644\u062a\u062d\u0645\u064a\u0644\u060c \u064a\u0631\u062c\u0649 \u0627\u0644\u0627\u0646\u062a\u0638\u0627\u0631...","Load Failed":"\u0641\u0634\u0644 \u0627\u0644\u062a\u062d\u0645\u064a\u0644","Already Loaded":"\u062a\u0645 \u0627\u0644\u062a\u062d\u0645\u064a\u0644 \u0628\u0627\u0644\u0641\u0639\u0644","Please Wait":"\u064a\u0631\u062c\u0649 \u0627\u0644\u0627\u0646\u062a\u0638\u0627\u0631","Done!":"\u062a\u0645 \u0628\u0646\u062c\u0627\u062d","Successfully Loaded":"\u062a\u0645 \u0627\u0644\u062a\u062d\u0645\u064a\u0644 \u0628\u0646\u062c\u0627\u062d","GoldHEN is Already Loaded ...":"\u062c\u0648\u0644\u062f \u0647\u064a\u0646 \u0645\u062d\u0645\u0644 \u0628\u0627\u0644\u0641\u0639\u0644 \u2713","GoldHEN v2.4b19.3 Loaded ...":"\u062a\u0645 \u062a\u0639\u062f\u064a\u0644 \u0627\u0644\u062c\u0647\u0627\u0632 \u0627\u0633\u062a\u0645\u062a\u0639 \u0628\u0648\u0642\u062a\u0643 \u2713","Failed to Load! Restart Your Console ...":"\u0641\u0634\u0644 \u0627\u0644\u062a\u062d\u0645\u064a\u0644. \u0623\u0639\u062f \u062a\u0634\u063a\u064a\u0644 \u0627\u0644\u062c\u0647\u0627\u0632"};
  function norm(v){return String(v||'').replace(/\s+/g,' ').replace(/^\s+|\s+$/g,'');}
  function arnum(v){return String(v).replace(/[0-9]/g,function(d){return '\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669'[Number(d)];});}
  function lookup(v){
    var t=norm(v), m, out;
    if(Object.prototype.hasOwnProperty.call(dictionary,t))return dictionary[t];
    m=t.match(/Installing Offline Cache\s*:\s*(\d+(?:\.\d+)?)\s*%?/i);
    if(m)return '\u062c\u0627\u0631\u064d \u062a\u062b\u0628\u064a\u062a \u0645\u0644\u0641\u0627\u062a \u0627\u0644\u062a\u0634\u063a\u064a\u0644 \u062f\u0648\u0646 \u0625\u0646\u062a\u0631\u0646\u062a  \u200e'+arnum(m[1])+'\u066a\u200e';
    if(/Installing Offline Cache/i.test(t))return '\u062c\u0627\u0631\u064d \u062a\u062b\u0628\u064a\u062a \u0645\u0644\u0641\u0627\u062a \u0627\u0644\u062a\u0634\u063a\u064a\u0644 \u062f\u0648\u0646 \u0625\u0646\u062a\u0631\u0646\u062a';
    if(isAlready(t))return '\u062c\u0648\u0644\u062f \u0647\u064a\u0646 \u0645\u062d\u0645\u0644 \u0628\u0627\u0644\u0641\u0639\u0644 \u2713';
    if(isLoaded(t))return '\u062a\u0645 \u062a\u0639\u062f\u064a\u0644 \u0627\u0644\u062c\u0647\u0627\u0632 \u0627\u0633\u062a\u0645\u062a\u0639 \u0628\u0648\u0642\u062a\u0643 \u2713';
    if(/^(Failed to Load|Load Failed)/i.test(t))return '\u0641\u0634\u0644 \u0627\u0644\u062a\u062d\u0645\u064a\u0644. \u0623\u0639\u062f \u062a\u0634\u063a\u064a\u0644 \u0627\u0644\u062c\u0647\u0627\u0632';
    if(/^(please wait|wait a moment)/i.test(t))return '\u064a\u0631\u062c\u0649 \u0627\u0644\u0627\u0646\u062a\u0638\u0627\u0631...';
    if(/^(Error|Failed to load)/i.test(t)&&!/installing cache/i.test(t))return t.replace(/^Error\s*:?/i,'\u062e\u0637\u0623:').replace(/^Failed to load!?/i,'\u0641\u0634\u0644 \u0627\u0644\u062a\u062d\u0645\u064a\u0644');
    if(/^Unsupported Firmware/i.test(t))return t.replace(/^Unsupported Firmware\s*:?/i,'\u0625\u0635\u062f\u0627\u0631 \u0627\u0644\u0646\u0638\u0627\u0645 \u063a\u064a\u0631 \u0645\u062f\u0639\u0648\u0645: ');
    if(/^PS4\s*\[5\.05\]/i.test(t)||/^PS4 GoldHEN Host for 5\.05 and 7\.00 to 14\.02/i.test(t))return '\u062a\u0639\u062f\u064a\u0644 \u0633\u0648\u0641\u062a \u0648\u064a\u0631 \u0645\u0646 5.05 \u0625\u0644\u0649 14.02 - Ashraf Yaser';
    if(/^PS4 Exploit Host/i.test(t))return '\u0648\u0627\u062c\u0647\u0629 \u062a\u0639\u062f\u064a\u0644 \u0623\u062c\u0647\u0632\u0629 PS4 - Ashraf Yaser';
    if((m=t.match(/^PS4 (\d+\.\d+) (?:FW )?(GoldHEN )?Host(?: (v[\d.]+))?/i)))return (m[2]?'\u062c\u0648\u0644\u062f \u0647\u064a\u0646 \u0644\u0646\u0638\u0627\u0645 ':'\u062a\u0639\u062f\u064a\u0644 \u0646\u0638\u0627\u0645 ')+m[1]+(m[3]?' \u00b7 '+m[3]:'')+' - Ashraf Yaser';
    if((m=t.match(/^PS4 Restore Host for (\d+\.\d+)/i)))return '\u0627\u0633\u062a\u0639\u0627\u062f\u0629 \u0648\u0627\u062c\u0647\u0629 \u0646\u0638\u0627\u0645 '+m[1];
    if(/^(PS4 Restore Host to User|Restore a Host to User)/i.test(t))return '\u0627\u0633\u062a\u0639\u0627\u062f\u0629 \u0627\u0644\u0648\u0627\u062c\u0647\u0629 \u0625\u0644\u0649 \u062f\u0644\u064a\u0644 \u0627\u0644\u0645\u0633\u062a\u062e\u062f\u0645';
    if((m=t.match(/^Restore PS4 (\d+\.\d+) FW (.*)$/i)))return '\u0627\u0633\u062a\u0639\u0627\u062f\u0629 \u0648\u0627\u062c\u0647\u0629 \u0646\u0638\u0627\u0645 '+m[1];
    if(/^Loading/i.test(t)){
      out=norm(t.replace(/^Loading\s*/i,'').replace(/[,! .]*Please Wait[! .]*$/i,'').replace(/[! .]+$/,''));
      if(!out||/^Payload$/i.test(out))return '\u062c\u0627\u0631\u064d \u0627\u0644\u062a\u062d\u0645\u064a\u0644\u060c \u064a\u0631\u062c\u0649 \u0627\u0644\u0627\u0646\u062a\u0638\u0627\u0631...';
      if(/^Jailbreak$/i.test(out))return '\u062c\u0627\u0631\u064d \u062a\u0639\u062f\u064a\u0644 \u0627\u0644\u0646\u0638\u0627\u0645\u060c \u064a\u0631\u062c\u0649 \u0627\u0644\u0627\u0646\u062a\u0638\u0627\u0631...';
      return '\u062c\u0627\u0631\u064d \u062a\u062d\u0645\u064a\u0644 '+(dictionary[out]||out)+'\u060c \u064a\u0631\u062c\u0649 \u0627\u0644\u0627\u0646\u062a\u0638\u0627\u0631...';
    }
    if((m=t.match(/^(GoldHEN|PS4 Debug|Orbis Toolbox|Orbis ToolBox)[^]*? for (\d+\.\d+) FW$/i)))return t.replace(/ for (\d+\.\d+) FW$/i,' \u0644\u0646\u0638\u0627\u0645 $1');
    if((m=t.match(/^Linux (?:Loader )?(\d+)GB (?:Launched|\(PS4-Pro\))/i)))return 'Linux '+m[1]+'GB '+(/Launched/i.test(t)?'\u062a\u0645 \u0627\u0644\u062a\u0634\u063a\u064a\u0644':'(PS4 Pro)');
    if(/GamerHack/i.test(t))return t.replace(/GamerHack(?:93)?/gi,'Ashraf Yaser');
    return t;
  }
  function isAlready(t){return /^GoldHEN(?:\s+v[0-9a-z.\-]+)?\s+(?:is\s+)?Already Loaded(?:\s*[.!\u2026]+)?$/i.test(norm(t));}
  function isLoaded(t){return /^GoldHEN(?:\s+v[0-9a-z.\-]+)?\s+Loaded(?:\s*[.!\u2026]+)?$/i.test(norm(t));}
  function state(t){
    if(/Now Close And Re-Open Your Browser/i.test(t))return 'close';
    if(/Error Installing Cache|Failed to Load|Load Failed|Content not Found|Unsupported Firmware|^Error[: !]/i.test(t))return 'error';
    if(/Cache Installed Successfully/i.test(t))return 'cache-success';
    if(isAlready(t))return 'already';
    if(isLoaded(t))return 'success';
    if(/Installing Offline Cache/i.test(t))return 'cache-progress';
    if(/Starting Cache Installation/i.test(t))return 'cache-start';
    return '';
  }
  // A read-only presentation model. No cache requests, changes, or device actions.
  // A stable ready state is required after an original terminal message. The hold
  // is a display precaution, never the evidence of completion.
  var READY_HOLD_MS=5000, SUCCESS_DISPLAY_MS=900;
  function realPercent(raw){
    var m=norm(raw).match(/Installing Offline Cache\s*:\s*(\d+(?:\.\d+)?)\s*%/i);
    if(!m)return null;
    var p=Number(m[1]);return isFinite(p)&&p>=0&&p<=100?Math.round(p):null;
  }
  function cacheModel(raw,cacheStatus,track,now,cacheOnly){
    raw=norm(raw);
    var st=state(raw), originalCacheError=/Error Installing Cache/i.test(raw);
    var terminal=st==='cache-success'||st==='close';
    var cacheText=terminal||st==='cache-progress'||st==='cache-start'||originalCacheError;
    if(!cacheText&&!cacheOnly){track.readySince=null;return null;}
    var p=realPercent(raw), changed=track.lastRaw!==raw;
    if(p!==null&&changed)track.percent=p;
    track.lastRaw=raw;
    if(typeof track.lastStatus!=='undefined'&&track.lastStatus!==cacheStatus)track.readySince=null;
    track.lastStatus=cacheStatus;
    var numeric=typeof track.percent==='number'?track.percent:null;
    var terminalPercent=numeric===100?100:null;
    var ready=cacheStatus===1||cacheStatus===4;
    var downloading=cacheStatus===2||cacheStatus===3;
    if(originalCacheError||track.error||cacheStatus===5||st==='error'){
      track.readySince=null;
      return {stage:'error',text:originalCacheError||st==='error'?lookup(raw):'\u062d\u062f\u062b \u062e\u0637\u0623 \u0623\u062b\u0646\u0627\u0621 \u062a\u062b\u0628\u064a\u062a \u0645\u0644\u0641\u0627\u062a \u0627\u0644\u062a\u0634\u063a\u064a\u0644. \u0644\u0645 \u064a\u062a\u0645 \u062a\u0623\u0643\u064a\u062f \u0627\u0643\u062a\u0645\u0627\u0644 \u0627\u0644\u062a\u062b\u0628\u064a\u062a',percent:null};
    }
    if(!terminal||!ready||downloading){
      track.readySince=null;
      if(terminal){
        return {stage:'verify',text:cacheStatus===null?'\u062a\u0639\u0630\u0631 \u062a\u0623\u0643\u064a\u062f \u0627\u0643\u062a\u0645\u0627\u0644 \u0627\u0644\u062a\u062b\u0628\u064a\u062a. \u0644\u0627 \u062a\u0642\u0641\u0644 \u0627\u0644\u0645\u062a\u0635\u0641\u062d \u0627\u0644\u0622\u0646':'\u062c\u0627\u0631\u064d \u0627\u0644\u062a\u062d\u0642\u0642 \u0645\u0646 \u0627\u0643\u062a\u0645\u0627\u0644 \u062a\u062b\u0628\u064a\u062a \u0627\u0644\u0645\u0644\u0641\u0627\u062a. \u0644\u0627 \u062a\u0642\u0641\u0644 \u0627\u0644\u0645\u062a\u0635\u0641\u062d \u0627\u0644\u0622\u0646',percent:numeric};
      }
      var title=(numeric===100)?'\u062c\u0627\u0631\u064d \u0625\u0646\u0647\u0627\u0621 \u062a\u062b\u0628\u064a\u062a \u0645\u0644\u0641\u0627\u062a \u0627\u0644\u062a\u0634\u063a\u064a\u0644 \u062f\u0648\u0646 \u0625\u0646\u062a\u0631\u0646\u062a':'\u062c\u0627\u0631\u064d \u062a\u062b\u0628\u064a\u062a \u0645\u0644\u0641\u0627\u062a \u0627\u0644\u062a\u0634\u063a\u064a\u0644 \u062f\u0648\u0646 \u0625\u0646\u062a\u0631\u0646\u062a';
      return {stage:numeric===null?'start':'progress',text:title,percent:numeric};
    }
    // The source's cache terminal message and the browser's ready state must
    // both remain valid. A new progress/error/checking event resets the hold.
    if(track.readySince===null||typeof track.readySince==='undefined')track.readySince=now;
    var elapsed=now-track.readySince;
    if(elapsed<READY_HOLD_MS)return {stage:'verify',text:'\u062c\u0627\u0631\u064d \u0627\u0644\u062a\u062d\u0642\u0642 \u0645\u0646 \u0627\u0643\u062a\u0645\u0627\u0644 \u062a\u062b\u0628\u064a\u062a \u0627\u0644\u0645\u0644\u0641\u0627\u062a. \u0644\u0627 \u062a\u0642\u0641\u0644 \u0627\u0644\u0645\u062a\u0635\u0641\u062d \u0627\u0644\u0622\u0646',percent:terminalPercent};
    if(st==='close'&&elapsed>=READY_HOLD_MS+SUCCESS_DISPLAY_MS)return {stage:'close',text:'\u0627\u0642\u0641\u0644 \u0627\u0644\u0645\u062a\u0635\u0641\u062d \u0648 \u0627\u0641\u062a\u062d\u0647 \u062a\u0627\u0646\u064a',percent:null};
    return {stage:'cache-success',text:'\u062a\u0645 \u062a\u062b\u0628\u064a\u062a \u0645\u0644\u0641\u0627\u062a \u0627\u0644\u062a\u0634\u063a\u064a\u0644 \u0628\u0646\u062c\u0627\u062d \u2713',percent:terminalPercent};
  }
  if(typeof module==='object'&&module.exports){module.exports={translate:lookup,state:state,cacheModel:cacheModel,realPercent:realPercent};return;}
  if(!document.body)return;
  var root=document.documentElement, body=document.body, doc=document;
  function add(el,c){if((' '+el.className+' ').indexOf(' '+c+' ')<0)el.className=norm(el.className+' '+c);}
  function remove(el,c){if((' '+el.className+' ').indexOf(' '+c+' ')>=0)el.className=norm((' '+el.className+' ').replace(' '+c+' ',' '));}
  function el(n,c){var e=doc.createElement(n);e.className=c||'';return e;}
  function txt(e){return norm(e.textContent||e.innerText||'');}
  function visible(e){while(e&&e.nodeType===1){var s=window.getComputedStyle?window.getComputedStyle(e,null):e.currentStyle;if(s&&(s.display==='none'||s.visibility==='hidden'||s.opacity==='0'))return false;e=e.parentNode;}return true;}
  add(root,'et-theme');
  if(body.querySelector('.et-main-grid'))add(body,'et-main-root');
  root.setAttribute('lang','ar');
  var brand=el('div','et-brand'), halo=el('div','et-halo'), logo=el('img'), footer=el('div','et-footer'), ph=el('div','et-phone'), prayer=el('div','et-prayer');
  brand.appendChild(halo);
  if(cfg.profile==='sasa'){add(brand,'et-sasa-brand');var sasa=el('span','et-sasa');sasa.textContent='SaSa';brand.appendChild(sasa);logo.src=cfg.goldLogo;logo.alt='GOLD HEN';}
  else{logo.src=cfg.logo;logo.alt='\u0627\u0644\u062a\u062a\u0634 \u00b7 GOLD HEN';}
  brand.appendChild(logo);
  ph.textContent=cfg.phone||'01015573160';prayer.textContent='\u0643\u0644 \u0645\u0646 \u0644\u0647 \u0646\u0628\u064a \u064a\u0635\u0644\u064a \u0639\u0644\u064a\u0647';
  footer.appendChild(ph);footer.appendChild(prayer);body.appendChild(footer);
  var heading=body.querySelector('h1'), hr=body.querySelector('hr'), menu=doc.getElementById('menu');
  if(heading)add(heading,'et-header');
  if(hr&&hr.parentNode===body)body.insertBefore(brand,hr.nextSibling);
  else body.insertBefore(brand,body.firstChild);
  // Compact standalone status pages; retain all original menus and controls.
  if(!menu&&body.querySelectorAll('button.btn').length===0&&doc.getElementById('msgs'))add(root,'et-single');
  doc.title=lookup(doc.title);
  var statuses=[doc.getElementById('msgs'),doc.getElementById('msgs2')], currentClose=null, closeTimer=null, frame=null;
  var cacheOnly=/(^|\/)cache[^/]*\.html$/i.test(window.location.pathname||'');
  var hasManifest=!!root.getAttribute('manifest')||cacheOnly;
  var cacheApi=null, cacheSource=null, cacheView=null, cacheText=null, cacheNumber=null;
  var earlyCacheTrack=hasManifest?window.__EL_TITSH_UI_CACHE_OBSERVATION__:null;
  var cacheTrack=earlyCacheTrack||{percent:null,readySince:null,error:false}, pollingQueued=false;
  try{if(hasManifest&&window.applicationCache)cacheApi=window.applicationCache;}catch(ignore){}
  function readCacheStatus(){try{var v=cacheApi?Number(cacheApi.status):null;return v!==null&&isFinite(v)?v:null;}catch(ignore){return null;}}
  function queueRefresh(){
    if(pollingQueued)return;pollingQueued=true;
    window.setTimeout(function(){pollingQueued=false;refresh();},0);
  }
  if(hasManifest&&statuses[0]){
    cacheView=el('div','et-status et-cache-view');
    cacheText=el('span','et-cache-message');cacheNumber=el('span','et-cache-number');
    cacheNumber.setAttribute('dir','ltr');cacheView.setAttribute('role','status');cacheView.setAttribute('aria-live','polite');
    cacheView.appendChild(cacheText);cacheView.appendChild(cacheNumber);cacheView.style.display='none';
    statuses[0].parentNode.insertBefore(cacheView,statuses[0].nextSibling);
  }
  if(earlyCacheTrack)earlyCacheTrack.notify=queueRefresh;
  if(!earlyCacheTrack&&cacheApi&&cacheApi.addEventListener){
    function listen(name,fn){try{cacheApi.addEventListener(name,fn,false);}catch(ignore){}}
    listen('checking',function(){cacheTrack.error=false;cacheTrack.percent=null;cacheTrack.readySince=null;queueRefresh();});
    listen('downloading',function(){cacheTrack.error=false;cacheTrack.percent=null;cacheTrack.readySince=null;queueRefresh();});
    listen('progress',function(e){
      if(e&&Number(e.total)>0&&isFinite(Number(e.loaded))){var p=Math.round(100*Number(e.loaded)/Number(e.total));if(p>=0&&p<=100)cacheTrack.percent=p;}
      cacheTrack.readySince=null;queueRefresh();
    });
    listen('cached',function(){queueRefresh();});
    listen('updateready',function(){queueRefresh();});
    listen('error',function(){cacheTrack.error=true;cacheTrack.readySince=null;queueRefresh();});
    listen('obsolete',function(){cacheTrack.error=true;cacheTrack.readySince=null;queueRefresh();});
  }
  function clearFrame(){if(frame&&frame.parentNode)frame.parentNode.removeChild(frame);frame=null;}
  function drawFrame(node){
    clearFrame();
    var ns='http://www.w3.org/2000/svg', w=Math.max(30,node.clientWidth), h=Math.max(20,node.clientHeight), path=doc.createElementNS(ns,'rect'), length=(w+h)*2;
    frame=doc.createElementNS(ns,'svg');frame.setAttribute('class','et-frame-svg');frame.setAttribute('viewBox','0 0 '+w+' '+h);frame.setAttribute('aria-hidden','true');
    path.setAttribute('x','1.5');path.setAttribute('y','1.5');path.setAttribute('width',String(w-3));path.setAttribute('height',String(h-3));path.setAttribute('rx','9');
    path.style.strokeDasharray=String(length);path.style.strokeDashoffset=String(length);frame.appendChild(path);node.appendChild(frame);
    window.setTimeout(function(){path.style.strokeDashoffset='0';},30);
  }
  if(statuses[0]&&statuses[0]!==heading)add(statuses[0],'et-status');
  if(statuses[1])add(statuses[1],'et-status');
  var progress=el('div','et-progress'), fill=el('span');progress.appendChild(fill);
  progress.setAttribute('aria-hidden','true');body.insertBefore(progress,footer);
  function label(node,value){
    var original=txt(node);
    if(value!==original&&value){if(node.getAttribute('data-et-display')!==value){node.setAttribute('data-et-display',value);add(node,'et-localized');}if(node.tagName==='BUTTON')node.setAttribute('aria-label',value);}
    else if(node.hasAttribute('data-et-display')){node.removeAttribute('data-et-display');remove(node,'et-localized');}
  }
  function burst(node){
    if(currentClose!==node||!visible(node))return;
    for(var i=0;i<24;i++)(function(i){
      var spot=el('span','et-particle');var ang=i*Math.PI/12,r=36+((i*19)%62);
      spot.style.left=(50+44*Math.cos(ang))+'%';spot.style.top=(50+48*Math.sin(ang))+'%';node.appendChild(spot);
      window.setTimeout(function(){spot.style.transform='translate('+Math.round(Math.cos(ang)*r)+'px,'+Math.round(Math.sin(ang)*r)+'px)';spot.style.opacity='0';},20);
      window.setTimeout(function(){if(spot.parentNode)spot.parentNode.removeChild(spot);},900);
    })(i);
  }
  function localizeStaticElements(){
    var nodes=body.querySelectorAll('h1,h2,h3,button,font'),i,j,n,t,tr;
    for(i=0;i<nodes.length;i++){
      n=nodes[i];if(n===footer||n===brand)continue;t=txt(n);
      if(/^(Special Thanks to:|Designed by:|A special thanks to all the devs)/i.test(t)){add(n,'et-original-credit');continue;}
      if(n===statuses[0]||n===statuses[1])continue;
      if(n.children.length===0){label(n,lookup(t));}
      else if(n.tagName==='H1'||n.tagName==='FONT'){
        // Only translate a direct static text node in a mixed heading, retaining counters and links.
        for(j=0;j<n.childNodes.length;j++){var child=n.childNodes[j];if(child.nodeType===3){tr=lookup(child.nodeValue);if(tr&&tr!==norm(child.nodeValue))child.nodeValue=child.nodeValue.replace(norm(child.nodeValue),tr);}}
      }
    }
  }
  var verificationTimer=null;
  function scheduleVerification(){
    if(verificationTimer!==null)return;
    verificationTimer=window.setTimeout(function(){verificationTimer=null;refresh();},750);
  }
  function cancelVerification(){if(verificationTimer!==null){window.clearTimeout(verificationTimer);verificationTimer=null;}}
  function setText(node,value){if(node.textContent!==value)node.textContent=value;}
  function display(node,value){if(node.style.display!==value)node.style.display=value;}
  function refresh(){
    var i,n,t,s,active=null,activeRaw='',activeState='';
    var cacheDecision=null;
    for(i=0;i<statuses.length;i++){
      n=statuses[i];if(!n)continue;t=txt(n);s=state(t);
      if(i===0&&cacheView){
        cacheDecision=cacheModel(t,readCacheStatus(),cacheTrack,Date.now(),cacheOnly);
        if(cacheDecision){
          cacheSource=n;add(n,'et-cache-source');
          // The original status node and its text are not changed. The
          // translated message, percentage and effects live in our own node.
          setText(cacheText,cacheDecision.stage==='cache-success'?cacheDecision.text.replace(/\s*\u2713\s*$/,''):cacheDecision.text);
          setText(cacheNumber,cacheDecision.percent===null?'':arnum(cacheDecision.percent)+'\u066a');
          display(cacheNumber,cacheDecision.percent===null?'none':'inline-block');
          display(cacheView,'block');
          if(cacheView.getAttribute('data-et-cache-stage')!==cacheDecision.stage)cacheView.setAttribute('data-et-cache-stage',cacheDecision.stage);
          active=cacheView;activeRaw=t;activeState=cacheDecision.stage;
          continue;
        }
        remove(n,'et-cache-source');display(cacheView,'none');
      }
      var displayText=lookup(t);
      if(s==='success'||s==='already'){
        displayText=displayText.replace(/\s*\u2713\s*$/,'');
        if(n.getAttribute('data-et-status-state')!==s)n.setAttribute('data-et-status-state',s);
      }else if(n.hasAttribute('data-et-status-state'))n.removeAttribute('data-et-status-state');
      label(n,displayText);
      if(n===heading&&s){remove(n,'et-header');add(n,'et-status');}else if(n===heading&&!s){remove(n,'et-status');add(n,'et-header');}
      if(!cacheDecision&&visible(n)&&(s||n!==heading)){active=n;activeRaw=t;activeState=s;}
    }
    if(activeState==='error')add(root,'et-error');else remove(root,'et-error');
    if(cacheDecision&&cacheDecision.percent!==null&&cacheDecision.stage!=='close'&&cacheDecision.stage!=='error'){
      if(progress.previousSibling!==cacheView)cacheView.parentNode.insertBefore(progress,cacheView.nextSibling);
      if(fill.style.width!==cacheDecision.percent+'%')fill.style.width=cacheDecision.percent+'%';display(progress,'block');
    }else{display(progress,'none');}
    // A timer is used only while checking the native cache's terminal
    // state. Never poll during ordinary device/status loading.
    if(cacheDecision&&(cacheDecision.stage==='verify'||cacheDecision.stage==='cache-success')&&readCacheStatus()!==null)scheduleVerification();
    else cancelVerification();
    if(activeState==='close'&&active===cacheView&&active!==currentClose){
      if(currentClose)remove(currentClose,'et-close');currentClose=active;add(active,'et-close');drawFrame(active);
      if(closeTimer)clearTimeout(closeTimer);
      closeTimer=setTimeout(function(){burst(active);},1050);
    }else if((activeState!=='close'||active!==cacheView)&&currentClose){remove(currentClose,'et-close');clearFrame();currentClose=null;if(closeTimer)clearTimeout(closeTimer);}
  }
  localizeStaticElements();
  refresh();
  // Use native DOM notifications. Never scan the whole page repeatedly.
  var Watcher=window.MutationObserver||window.WebKitMutationObserver, observing=false;
  if(Watcher){
    try{
      var observer=new Watcher(queueRefresh);
      for(var wi=0;wi<statuses.length;wi++)if(statuses[wi])observer.observe(statuses[wi],{childList:true,characterData:true,subtree:true});
      observing=true;
    }catch(ignore){}
  }
  // Compatibility fallback only: compare the original status text, and
  // re-render only when its value changes. No periodic work on supported browsers.
  if(!observing){
    var lastStatusSignature='';
    var fallback=function(){
      var signature='';
      for(var j=0;j<statuses.length;j++)if(statuses[j])signature+='|'+txt(statuses[j]);
      if(signature!==lastStatusSignature){lastStatusSignature=signature;refresh();}
      // Standalone non-cache loading views need no further fallback checks
      // once the original program has emitted a terminal outcome.
      if(!hasManifest&&!menu&&statuses[0]&&/^(success|already|error)$/.test(state(txt(statuses[0]))))return;
      window.setTimeout(fallback,900);
    };
    window.setTimeout(fallback,900);
  }
})();
