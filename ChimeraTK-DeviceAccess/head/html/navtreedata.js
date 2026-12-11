/*
 @licstart  The following is the entire license notice for the JavaScript code in this file.

 The MIT License (MIT)

 Copyright (C) 1997-2020 by Dimitri van Heesch

 Permission is hereby granted, free of charge, to any person obtaining a copy of this software
 and associated documentation files (the "Software"), to deal in the Software without restriction,
 including without limitation the rights to use, copy, modify, merge, publish, distribute,
 sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is
 furnished to do so, subject to the following conditions:

 The above copyright notice and this permission notice shall be included in all copies or
 substantial portions of the Software.

 THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING
 BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM,
 DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

 @licend  The above is the entire license notice for the JavaScript code in this file
*/
var NAVTREE =
[
  [ "ChimeraTK-DeviceAccess", "index.html", [
    [ "First steps", "index.html#first_steps", null ],
    [ "Multi Value Registers (1D Register Accessors)", "accessor1d.html", null ],
    [ "2D Register Accessors", "accessor2d.html", null ],
    [ "Using and creating custom backends", "custom_backends.html", [
      [ "Writing Dummies: Extending the DummyBackend", "custom_backends.html#writing_dummies", null ],
      [ "The Plugin Mechanism", "custom_backends.html#plugin_mechanism", [
        [ "Linking custom backends at compile time (recommended)", "custom_backends.html#linking_backends", null ],
        [ "Loading custom backends at run time", "custom_backends.html#loading_backends", null ],
        [ "Writing your own backed", "custom_backends.html#writing_backends", null ],
        [ "Debian packaging scheme for external backends", "custom_backends.html#backend_packaging_scheme", [
          [ "Usage in the packaging scripts", "custom_backends.html#backend_packaging_usage", null ]
        ] ]
      ] ]
    ] ],
    [ "Data Consistency Group", "data_consistency_group.html", null ],
    [ "Design: AsyncNDRegisterAccessor", "design__async_n_d_register_accessor__numeric_addressed.html", [
      [ "Concept overview", "design__async_n_d_register_accessor__numeric_addressed.html#conceptOverview", [
        [ "AsyncNDRegisterAccessors and the AsyncAccessorManager", "design__async_n_d_register_accessor__numeric_addressed.html#design_AsyncAccessorManager", null ],
        [ "The TriggeredPollDistributor", "design__async_n_d_register_accessor__numeric_addressed.html#design_TriggeredPollDistributor", null ],
        [ "The SubDomain", "design__async_n_d_register_accessor__numeric_addressed.html#design_SubDomain", null ],
        [ "Vision: Using the VariableDistributor DOOCS backend", "design__async_n_d_register_accessor__numeric_addressed.html#design_envisioned_DoocsDistributor", null ]
      ] ],
      [ "The AsyncNDRegisterAccessor and the AsyncAccessorManager", "design__async_n_d_register_accessor__numeric_addressed.html#design_AsyncNDRegisterAccessor", [
        [ "Design decisions and implementation details", "design__async_n_d_register_accessor__numeric_addressed.html#AsyncNDRegisterAccessor_details", null ],
        [ "Exception handling", "design__async_n_d_register_accessor__numeric_addressed.html#AsyncNDRegisterAccessor_exceptions", null ],
        [ "Interface for implementing backends", "design__async_n_d_register_accessor__numeric_addressed.html#AsyncNDRegisterAccessor_usage", null ]
      ] ],
      [ "Implementation in the NumericAddressedBackend", "design__async_n_d_register_accessor__numeric_addressed.html#design_async_NumericAddressedBackend", [
        [ "Asynchronous registers in the map file", "design__async_n_d_register_accessor__numeric_addressed.html#design_async_map_file", [
          [ "Canonical interrupt names", "design__async_n_d_register_accessor__numeric_addressed.html#design_async_canonical_interrupt_name", null ]
        ] ]
      ] ]
    ] ],
    [ "Device Mapping", "dmap.html", [
      [ "file search (NumericAddressedBackend-based backends)", "dmap.html#Map", null ],
      [ "CimeraTK device descriptor", "dmap.html#The", null ]
    ] ],
    [ "Exceptions and recovery", "exceptions.html", [
      [ "Exceptions", "exceptions.html#Exceptions", null ],
      [ "isFunctional()", "exceptions.html#isFunctional", null ],
      [ "Recovery", "exceptions.html#recovery", [
        [ "Recovery on re-open", "exceptions.html#recover_open", null ],
        [ "Automatic recovery", "exceptions.html#auto_recover", null ],
        [ "No recovery necessary", "exceptions.html#no_recovery", null ]
      ] ]
    ] ],
    [ "JMAP map file format", "jmap.html", [
      [ "Fundamental concepts", "jmap.html#jmap_fundamentals", [
        [ "Comments", "jmap.html#jmap_comments", null ]
      ] ],
      [ "Register entry", "jmap.html#jmap_register", [
        [ "Address", "jmap.html#jmap_address", null ],
        [ "Access", "jmap.html#jmap_access", null ],
        [ "Number of elements and bytes per element", "jmap.html#jmap_elements", null ],
        [ "Representation", "jmap.html#jmap_representation", null ],
        [ "Description and engineering unit", "jmap.html#jmap_description", null ],
        [ "Conditional register selection", "jmap.html#jmap_register_selection", [
          [ "Module-Level Selection Inheritance", "jmap.html#jmap_module_selection_inheritance", null ]
        ] ]
      ] ],
      [ "Modules and hierarchical names", "jmap.html#jmap_modules", [
        [ "Modules", "jmap.html#jmap_simple_modules", null ],
        [ "Address inheritance", "jmap.html#jmap_address_inheritance", null ]
      ] ],
      [ "Advanced features", "jmap.html#jmap_advanced", [
        [ "Interrupts", "jmap.html#jmap_interrupts", null ],
        [ "Interrupts derived from the ISR bit fields of an INTC controller", "jmap.html#jmap_interrupts_isr", null ],
        [ "2D multiplexed registers", "jmap.html#jmap_2d", [
          [ "Channel slices", "jmap.html#jmap_channel_slices", null ],
          [ "Channel bit fields", "jmap.html#jmap_channel_bitfields", null ],
          [ "Conditional channels", "jmap.html#jmap_channel_selection", null ]
        ] ],
        [ "Double buffering", "jmap.html#jmap_double_buffering", null ],
        [ "Bit fields", "jmap.html#jmap_bitfields", null ]
      ] ],
      [ "Metadata", "jmap.html#jmap_metadata", null ],
      [ "See also", "jmap.html#jmap_references", null ]
    ] ],
    [ "Logical Name Mapping Backend", "lmap.html", [
      [ "CDD syntax", "lmap.html#cdd", null ],
      [ "Map file syntax", "lmap.html#map", [
        [ "Variables and constants", "lmap.html#variables_and_constants", null ],
        [ "Self-referencing redirects", "lmap.html#internal_redirect", null ]
      ] ],
      [ "Accessor plugins", "lmap.html#plugins", [
        [ "multiply", "lmap.html#plugins_reference_multiply", null ],
        [ "math", "lmap.html#plugins_reference_math", null ],
        [ "forceReadOnly", "lmap.html#plugins_reference_force_read_only", null ],
        [ "forcePollingRead", "lmap.html#plugins_reference_force_polling_read", null ],
        [ "monostableTrigger", "lmap.html#plugins_reference_monostable_trigger", null ],
        [ "typeHintModifier", "lmap.html#plugins_reference_type_hint_modifier", null ],
        [ "Double Buffering plugin for the Logical Name Mapper", "lmap.html#double_buffering_plugin", null ],
        [ "bitRange", "lmap.html#plugins_reference_bit_range", null ],
        [ "tagModifier", "lmap.html#plugins_reference_tag_modifier", null ],
        [ "setDescription", "lmap.html#plugins_reference_set_description", null ],
        [ "isStatusOutput", "lmap.html#plugins_reference_is_status_output", null ],
        [ "hasReverseRecovery", "lmap.html#plugins_reference_is_reverse_recovery", null ],
        [ "fanOut", "lmap.html#plugins_reference_fanout", null ]
      ] ]
    ] ],
    [ "Basic Example", "basic_example.html", null ],
    [ "Accessing numeric-addressed registers without a map file", "numeric_addresses.html", null ],
    [ "Questions and Answers", "q_and_a.html", [
      [ "Why do RegisterAccessors not have an assignment operator for other RegisterAccessors?", "q_and_a.html#why_no_accessor_assignment", [
        [ "Details:", "q_and_a.html#q_and_a_details", null ]
      ] ],
      [ "Why can I not read SEQUENCE registers?", "q_and_a.html#use_sequences", null ]
    ] ],
    [ "Technical specification: Mapping of DataConsistencyKeys to VersionNumbers V0.0WIP", "spec__data_consistency_key_mapping.html", null ],
    [ "Technical specification DeviceBackend", "spec__device_backend.html", null ],
    [ "Technical specification: TransferElement V1.2", "spec__transfer_element.html", null ],
    [ "Testing applications using the DummyBackends", "testing_with_dummy_backends.html", [
      [ "Specifying the dummies in the device map file", "testing_with_dummy_backends.html#dmap_specify_dummies", null ],
      [ "Writeing to read-only registers", "testing_with_dummy_backends.html#dummy_backends_write_readonly", null ]
    ] ],
    [ "Using push-type inputs with AccessMode::wait_for_new_data", "wait_for_new_data.html", null ],
    [ "XDMA backend", "md_doc_2xdma__backend.html", [
      [ "Prerequisites", "md_doc_2xdma__backend.html#autotoc_md128", null ],
      [ "Mapping of XDMA driver interfaces", "md_doc_2xdma__backend.html#autotoc_md129", [
        [ "AXI-Lite Master interface", "md_doc_2xdma__backend.html#autotoc_md130", null ],
        [ "AXI MM DMA interface", "md_doc_2xdma__backend.html#autotoc_md131", null ],
        [ "Interrupt lines (events)", "md_doc_2xdma__backend.html#autotoc_md132", null ]
      ] ]
    ] ],
    [ "Change Requests", "change_requests.html", [
      [ "Index", "change_requests.html#change_requests_index", null ],
      [ "CR-001: Interrupt-driven reads on double-buffered registers (verification)", "md_doc_2change-requests_2_c_r-001-interrupts-with-double-buffering.html", [
        [ "Requirements", "md_doc_2change-requests_2_c_r-001-interrupts-with-double-buffering.html#autotoc_md1", null ],
        [ "Specifications", "md_doc_2change-requests_2_c_r-001-interrupts-with-double-buffering.html#autotoc_md2", [
          [ "How the path already works (no code change)", "md_doc_2change-requests_2_c_r-001-interrupts-with-double-buffering.html#autotoc_md3", null ],
          [ "Out of scope: BUF0/BUF1 buffer views", "md_doc_2change-requests_2_c_r-001-interrupts-with-double-buffering.html#autotoc_md4", null ]
        ] ],
        [ "Test plan", "md_doc_2change-requests_2_c_r-001-interrupts-with-double-buffering.html#autotoc_md5", null ]
      ] ],
      [ "CR-002: Test interrupt-driven reads on a double-buffered named channel", "md_doc_2change-requests_2_c_r-002-interrupt-driven-double-buffered-named-channel.html", [
        [ "Requirements", "md_doc_2change-requests_2_c_r-002-interrupt-driven-double-buffered-named-channel.html#autotoc_md7", null ],
        [ "Specifications", "md_doc_2change-requests_2_c_r-002-interrupt-driven-double-buffered-named-channel.html#autotoc_md8", null ],
        [ "Test plan", "md_doc_2change-requests_2_c_r-002-interrupt-driven-double-buffered-named-channel.html#autotoc_md9", null ]
      ] ],
      [ "CR-003: Support bit ranges in named channels of a 2D register", "md_doc_2change-requests_2_c_r-003-bit-ranges-in-named-channels.html", [
        [ "Requirements", "md_doc_2change-requests_2_c_r-003-bit-ranges-in-named-channels.html#autotoc_md11", null ],
        [ "Specifications", "md_doc_2change-requests_2_c_r-003-bit-ranges-in-named-channels.html#autotoc_md12", null ],
        [ "Test plan", "md_doc_2change-requests_2_c_r-003-bit-ranges-in-named-channels.html#autotoc_md13", null ],
        [ "Alternatives considered", "md_doc_2change-requests_2_c_r-003-bit-ranges-in-named-channels.html#autotoc_md14", null ]
      ] ],
      [ "CR-004: Tests for data consistency keys in double-buffered registers", "md_doc_2change-requests_2_c_r-004-data-consistency-keys-in-double-buffered-registers.html", [
        [ "Requirements", "md_doc_2change-requests_2_c_r-004-data-consistency-keys-in-double-buffered-registers.html#autotoc_md16", null ],
        [ "Specifications", "md_doc_2change-requests_2_c_r-004-data-consistency-keys-in-double-buffered-registers.html#autotoc_md17", null ],
        [ "Test plan", "md_doc_2change-requests_2_c_r-004-data-consistency-keys-in-double-buffered-registers.html#autotoc_md18", null ]
      ] ],
      [ "CR-005: Tool to write a jmap file from a device catalogue", "md_doc_2change-requests_2_c_r-005-device-to-jmap.html", [
        [ "Requirements", "md_doc_2change-requests_2_c_r-005-device-to-jmap.html#autotoc_md20", null ],
        [ "Specifications", "md_doc_2change-requests_2_c_r-005-device-to-jmap.html#autotoc_md21", null ],
        [ "Test plan", "md_doc_2change-requests_2_c_r-005-device-to-jmap.html#autotoc_md22", null ]
      ] ],
      [ "CR-006: JMAP file format version 1.0", "md_doc_2change-requests_2_c_r-006-jmap-file-format-version.html", [
        [ "Requirements", "md_doc_2change-requests_2_c_r-006-jmap-file-format-version.html#autotoc_md24", null ],
        [ "Specifications", "md_doc_2change-requests_2_c_r-006-jmap-file-format-version.html#autotoc_md25", null ],
        [ "Test plan", "md_doc_2change-requests_2_c_r-006-jmap-file-format-version.html#autotoc_md26", null ]
      ] ],
      [ "CR-009: Rebot connection close must not throw on a reset connection", "md_doc_2change-requests_2_c_r-009-rebot-connection-close-on-reset.html", [
        [ "Requirements", "md_doc_2change-requests_2_c_r-009-rebot-connection-close-on-reset.html#autotoc_md28", null ],
        [ "Specifications", "md_doc_2change-requests_2_c_r-009-rebot-connection-close-on-reset.html#autotoc_md29", [
          [ "Alternatives considered", "md_doc_2change-requests_2_c_r-009-rebot-connection-close-on-reset.html#autotoc_md30", null ]
        ] ],
        [ "Test plan", "md_doc_2change-requests_2_c_r-009-rebot-connection-close-on-reset.html#autotoc_md31", null ]
      ] ],
      [ "CR-011: Grouped demultiplexing of muxed 2D channel slices", "md_doc_2change-requests_2_c_r-011-grouped-demultiplexing-of-muxed-channel-slices.html", [
        [ "Requirements", "md_doc_2change-requests_2_c_r-011-grouped-demultiplexing-of-muxed-channel-slices.html#autotoc_md33", null ],
        [ "Specifications", "md_doc_2change-requests_2_c_r-011-grouped-demultiplexing-of-muxed-channel-slices.html#autotoc_md34", null ],
        [ "Test plan", "md_doc_2change-requests_2_c_r-011-grouped-demultiplexing-of-muxed-channel-slices.html#autotoc_md35", null ],
        [ "Alternatives considered", "md_doc_2change-requests_2_c_r-011-grouped-demultiplexing-of-muxed-channel-slices.html#autotoc_md36", null ]
      ] ],
      [ "CR-012: Backend-specific interrupt handler entries in the JMAP file", "md_doc_2change-requests_2_c_r-012-backend-specific-interrupt-handler-entries.html", [
        [ "Requirements", "md_doc_2change-requests_2_c_r-012-backend-specific-interrupt-handler-entries.html#autotoc_md38", null ],
        [ "Specifications", "md_doc_2change-requests_2_c_r-012-backend-specific-interrupt-handler-entries.html#autotoc_md39", null ],
        [ "Test plan", "md_doc_2change-requests_2_c_r-012-backend-specific-interrupt-handler-entries.html#autotoc_md40", null ]
      ] ],
      [ "CR-017: Confine Boost program_options to the device-to-jmap tool", "md_doc_2change-requests_2_c_r-017-confine-boost-program-options-to-tool.html", [
        [ "Requirements", "md_doc_2change-requests_2_c_r-017-confine-boost-program-options-to-tool.html#autotoc_md42", null ],
        [ "Specifications", "md_doc_2change-requests_2_c_r-017-confine-boost-program-options-to-tool.html#autotoc_md43", [
          [ "Alternatives considered", "md_doc_2change-requests_2_c_r-017-confine-boost-program-options-to-tool.html#autotoc_md44", null ]
        ] ],
        [ "Test plan", "md_doc_2change-requests_2_c_r-017-confine-boost-program-options-to-tool.html#autotoc_md45", null ]
      ] ],
      [ "CR-018: per-field inheritance of JMAP addresses", "md_doc_2change-requests_2_c_r-018-per-field-jmap-address-inheritance.html", [
        [ "Requirements", "md_doc_2change-requests_2_c_r-018-per-field-jmap-address-inheritance.html#autotoc_md47", null ],
        [ "Specifications", "md_doc_2change-requests_2_c_r-018-per-field-jmap-address-inheritance.html#autotoc_md48", [
          [ "JsonAddressSpaceEntry (modified)", "md_doc_2change-requests_2_c_r-018-per-field-jmap-address-inheritance.html#autotoc_md49", null ],
          [ "JsonAddressSpaceEntry::Address (modified)", "md_doc_2change-requests_2_c_r-018-per-field-jmap-address-inheritance.html#autotoc_md50", null ],
          [ "JsonMapFileParser::parse (modified)", "md_doc_2change-requests_2_c_r-018-per-field-jmap-address-inheritance.html#autotoc_md51", null ],
          [ "Format documentation (modified)", "md_doc_2change-requests_2_c_r-018-per-field-jmap-address-inheritance.html#autotoc_md52", null ],
          [ "chimeratk-map-to-jmap (modified)", "md_doc_2change-requests_2_c_r-018-per-field-jmap-address-inheritance.html#autotoc_md53", null ],
          [ "Alternatives considered", "md_doc_2change-requests_2_c_r-018-per-field-jmap-address-inheritance.html#autotoc_md54", null ]
        ] ],
        [ "Test plan", "md_doc_2change-requests_2_c_r-018-per-field-jmap-address-inheritance.html#autotoc_md55", null ]
      ] ],
      [ "CR-019: Implicit interrupt registers from INTC ISR bit fields", "md_doc_2change-requests_2_c_r-019-interrupt-registers-from-isr-bit-fields.html", [
        [ "Requirements", "md_doc_2change-requests_2_c_r-019-interrupt-registers-from-isr-bit-fields.html#autotoc_md57", null ],
        [ "Specifications", "md_doc_2change-requests_2_c_r-019-interrupt-registers-from-isr-bit-fields.html#autotoc_md58", [
          [ "NumericAddressedRegisterCatalogue (modified)", "md_doc_2change-requests_2_c_r-019-interrupt-registers-from-isr-bit-fields.html#autotoc_md59", null ],
          [ "async::MuxedInterruptDistributorFactory (modified)", "md_doc_2change-requests_2_c_r-019-interrupt-registers-from-isr-bit-fields.html#autotoc_md60", null ],
          [ "async::GenericMuxedInterruptDistributor (modified)", "md_doc_2change-requests_2_c_r-019-interrupt-registers-from-isr-bit-fields.html#autotoc_md61", null ],
          [ "getInterruptControllerNameAndDescription (new)", "md_doc_2change-requests_2_c_r-019-interrupt-registers-from-isr-bit-fields.html#autotoc_md62", null ],
          [ "detail::InterruptHandlerEntry (modified)", "md_doc_2change-requests_2_c_r-019-interrupt-registers-from-isr-bit-fields.html#autotoc_md63", null ],
          [ "detail::JsonMapFileParser::Imp (modified)", "md_doc_2change-requests_2_c_r-019-interrupt-registers-from-isr-bit-fields.html#autotoc_md64", null ],
          [ "Alternatives considered", "md_doc_2change-requests_2_c_r-019-interrupt-registers-from-isr-bit-fields.html#autotoc_md65", null ]
        ] ],
        [ "Test plan", "md_doc_2change-requests_2_c_r-019-interrupt-registers-from-isr-bit-fields.html#autotoc_md66", null ]
      ] ],
      [ "CR-020: Register-name references in triggeredByInterrupt", "md_doc_2change-requests_2_c_r-020-register-name-interrupt-references.html", [
        [ "Requirements", "md_doc_2change-requests_2_c_r-020-register-name-interrupt-references.html#autotoc_md68", null ],
        [ "Specifications", "md_doc_2change-requests_2_c_r-020-register-name-interrupt-references.html#autotoc_md69", [
          [ "doc/jmapFormat.dox (modified)", "md_doc_2change-requests_2_c_r-020-register-name-interrupt-references.html#autotoc_md70", null ],
          [ "schemas/jmap.schema.json (modified)", "md_doc_2change-requests_2_c_r-020-register-name-interrupt-references.html#autotoc_md71", null ],
          [ "NumericAddressedRegisterInfo (modified)", "md_doc_2change-requests_2_c_r-020-register-name-interrupt-references.html#autotoc_md72", null ],
          [ "NumericAddressedRegisterCatalogue (modified)", "md_doc_2change-requests_2_c_r-020-register-name-interrupt-references.html#autotoc_md73", null ],
          [ "NumericAddressedBackend (modified)", "md_doc_2change-requests_2_c_r-020-register-name-interrupt-references.html#autotoc_md74", null ],
          [ "detail::JsonAddressSpaceEntry (modified)", "md_doc_2change-requests_2_c_r-020-register-name-interrupt-references.html#autotoc_md75", null ],
          [ "detail::JsonMapFileParser::Imp (modified)", "md_doc_2change-requests_2_c_r-020-register-name-interrupt-references.html#autotoc_md76", null ],
          [ "TraditionalMapFileParser (modified)", "md_doc_2change-requests_2_c_r-020-register-name-interrupt-references.html#autotoc_md77", null ],
          [ "nlohmann::adl_serializer (modified)", "md_doc_2change-requests_2_c_r-020-register-name-interrupt-references.html#autotoc_md78", null ],
          [ "async::GenericMuxedInterruptDistributor (modified)", "md_doc_2change-requests_2_c_r-020-register-name-interrupt-references.html#autotoc_md79", null ],
          [ "Alternatives considered", "md_doc_2change-requests_2_c_r-020-register-name-interrupt-references.html#autotoc_md80", null ]
        ] ],
        [ "Test plan", "md_doc_2change-requests_2_c_r-020-register-name-interrupt-references.html#autotoc_md81", null ]
      ] ],
      [ "CR-021: secondaryBufferAddress grammar", "md_doc_2change-requests_2_c_r-021-secondary-buffer-address.html", [
        [ "Requirements", "md_doc_2change-requests_2_c_r-021-secondary-buffer-address.html#autotoc_md83", null ],
        [ "Specifications", "md_doc_2change-requests_2_c_r-021-secondary-buffer-address.html#autotoc_md84", [
          [ "JsonAddressSpaceEntry::Address (modified)", "md_doc_2change-requests_2_c_r-021-secondary-buffer-address.html#autotoc_md85", null ],
          [ "JsonAddressSpaceEntry::DoubleBufferingInfo (modified)", "md_doc_2change-requests_2_c_r-021-secondary-buffer-address.html#autotoc_md86", null ],
          [ "JsonAddressSpaceEntry::DoubleBufferingInfo::SecondAddress (removed)", "md_doc_2change-requests_2_c_r-021-secondary-buffer-address.html#autotoc_md87", null ],
          [ "JsonAddressSpaceEntry (modified)", "md_doc_2change-requests_2_c_r-021-secondary-buffer-address.html#autotoc_md88", null ],
          [ "NumericAddressedRegisterInfo::DoubleBufferInfo (modified)", "md_doc_2change-requests_2_c_r-021-secondary-buffer-address.html#autotoc_md89", null ],
          [ "Format documentation (modified)", "md_doc_2change-requests_2_c_r-021-secondary-buffer-address.html#autotoc_md90", null ],
          [ "JSON schema (modified)", "md_doc_2change-requests_2_c_r-021-secondary-buffer-address.html#autotoc_md91", null ]
        ] ],
        [ "Alternatives considered", "md_doc_2change-requests_2_c_r-021-secondary-buffer-address.html#autotoc_md92", null ],
        [ "Test plan", "md_doc_2change-requests_2_c_r-021-secondary-buffer-address.html#autotoc_md93", null ]
      ] ],
      [ "CR-022: representation widths and channel words", "md_doc_2change-requests_2_c_r-022-representation-widths.html", [
        [ "Requirements", "md_doc_2change-requests_2_c_r-022-representation-widths.html#autotoc_md95", null ],
        [ "Specifications", "md_doc_2change-requests_2_c_r-022-representation-widths.html#autotoc_md96", [
          [ "JsonAddressSpaceEntry::Representation (modified)", "md_doc_2change-requests_2_c_r-022-representation-widths.html#autotoc_md97", null ],
          [ "JsonAddressSpaceEntry::validate (modified)", "md_doc_2change-requests_2_c_r-022-representation-widths.html#autotoc_md98", null ],
          [ "JsonAddressSpaceEntry::makeChannelInfo (modified)", "md_doc_2change-requests_2_c_r-022-representation-widths.html#autotoc_md99", null ],
          [ "Format documentation (modified)", "md_doc_2change-requests_2_c_r-022-representation-widths.html#autotoc_md100", null ],
          [ "JSON schema (modified)", "md_doc_2change-requests_2_c_r-022-representation-widths.html#autotoc_md101", null ],
          [ "chimeratk-map-to-jmap (modified)", "md_doc_2change-requests_2_c_r-022-representation-widths.html#autotoc_md102", null ]
        ] ],
        [ "Test plan", "md_doc_2change-requests_2_c_r-022-representation-widths.html#autotoc_md103", null ]
      ] ],
      [ "CR-023: Sub-word channel width on the ISR register", "md_doc_2change-requests_2_c_r-023-sub-word-isr-width.html", [
        [ "Requirements", "md_doc_2change-requests_2_c_r-023-sub-word-isr-width.html#autotoc_md105", null ],
        [ "Specifications", "md_doc_2change-requests_2_c_r-023-sub-word-isr-width.html#autotoc_md106", [
          [ "async::GenericMuxedInterruptDistributor (modified)", "md_doc_2change-requests_2_c_r-023-sub-word-isr-width.html#autotoc_md107", null ],
          [ "Format documentation (modified)", "md_doc_2change-requests_2_c_r-023-sub-word-isr-width.html#autotoc_md108", null ],
          [ "Alternatives considered", "md_doc_2change-requests_2_c_r-023-sub-word-isr-width.html#autotoc_md109", null ]
        ] ],
        [ "Test plan", "md_doc_2change-requests_2_c_r-023-sub-word-isr-width.html#autotoc_md110", null ]
      ] ]
    ] ],
    [ "Todo List", "todo.html", null ],
    [ "Namespaces", "namespaces.html", [
      [ "Namespace List", "namespaces.html", "namespaces_dup" ],
      [ "Namespace Members", "namespacemembers.html", [
        [ "All", "namespacemembers.html", "namespacemembers_dup" ],
        [ "Functions", "namespacemembers_func.html", null ],
        [ "Variables", "namespacemembers_vars.html", null ],
        [ "Typedefs", "namespacemembers_type.html", null ],
        [ "Enumerations", "namespacemembers_enum.html", null ],
        [ "Enumerator", "namespacemembers_eval.html", null ]
      ] ]
    ] ],
    [ "Concepts", "concepts.html", "concepts" ],
    [ "Classes", "annotated.html", [
      [ "Class List", "annotated.html", "annotated_dup" ],
      [ "Class Index", "classes.html", null ],
      [ "Class Hierarchy", "hierarchy.html", "hierarchy" ],
      [ "Class Members", "functions.html", [
        [ "All", "functions.html", "functions_dup" ],
        [ "Functions", "functions_func.html", "functions_func" ],
        [ "Variables", "functions_vars.html", "functions_vars" ],
        [ "Typedefs", "functions_type.html", null ],
        [ "Enumerations", "functions_enum.html", null ],
        [ "Enumerator", "functions_eval.html", null ],
        [ "Related Symbols", "functions_rela.html", null ]
      ] ]
    ] ],
    [ "Files", "files.html", [
      [ "File List", "files.html", "files_dup" ],
      [ "File Members", "globals.html", [
        [ "All", "globals.html", "globals_dup" ],
        [ "Functions", "globals_func.html", "globals_func" ],
        [ "Variables", "globals_vars.html", null ],
        [ "Typedefs", "globals_type.html", null ],
        [ "Enumerations", "globals_enum.html", null ],
        [ "Macros", "globals_defs.html", "globals_defs" ]
      ] ]
    ] ],
    [ "Examples", "examples.html", "examples" ]
  ] ]
];

var NAVTREEINDEX =
[
"_access_mode_8cc.html",
"_l_n_m_backend_bit_accessor_8cc.html",
"_shared_accessor_8cc_source.html",
"_wrong_version_backend_compat_8cc.html",
"class_chimera_t_k_1_1_backend_register_catalogue_impl_iterator.html#a2cfdacb8a247e0615094b61dae8814a6",
"class_chimera_t_k_1_1_data_consistency_group_detail_1_1_simple_matcher.html#a592358dc098c43b42cdb4d93aea23e5f",
"class_chimera_t_k_1_1_device_backend_impl.html#af3d0bf8e10ed0ea9fabb1b8ed9146ebc",
"class_chimera_t_k_1_1_dummy_backend_base.html#a5968c9003cfcde7145f2c86c40ccede2",
"class_chimera_t_k_1_1_l_n_m_backend_1_1_accessor_plugin.html#a4884ca9095e4450dfd5357845338dcd5",
"class_chimera_t_k_1_1_l_n_m_backend_bit_accessor.html#a1a2e912ef220ceb5908297eeecfaaaa2",
"class_chimera_t_k_1_1_logical_name_mapping_backend.html#a6b020ac5ae848f98a0220c858d7808e7",
"class_chimera_t_k_1_1_numeric_addressed_backend.html#ad74a9f9537e1ccf81800bf4e43d75b72",
"class_chimera_t_k_1_1_numeric_addressed_register_info.html#a1060a38ef23dfafd5bd0e1eff5800aed",
"class_chimera_t_k_1_1_read_any_group_1_1_notification.html#a6f92c6c1b0b519bcc76cd27a6b3a3909",
"class_chimera_t_k_1_1_register_path.html#a1d5ac815337901eddc118e3fb41a4104",
"class_chimera_t_k_1_1_subdevice_register_accessor.html#a632ff866203bf56bf56e87daccd2da07",
"class_chimera_t_k_1_1_transfer_element_abstractor.html",
"class_chimera_t_k_1_1_two_d_register_accessor.html#a661ec82f0a471589c0d9509754a3bf40",
"class_chimera_t_k_1_1_unified_backend_test.html#a7cbeaffc7a70b33d444c59af4ac20f55",
"class_chimera_t_k_1_1async_1_1_data_consistency_key.html#a947c92c4328b5a17697a2160783b530c",
"class_chimera_t_k_1_1async_1_1_sub_domain.html#a057ecf736f834f5435fe017f6f196991",
"class_decorator_test_accessor.html#afa6ec86001c413553bdd571d079d0982",
"dir_b35ccfff742bbee9ac938f970bb4baeb.html",
"lmap.html#plugins_reference_force_polling_read",
"namespace_chimera_t_k.html#ab626f75a2569cda2f3b0869d754aee11abdd166af3a63f7be696dd17a218a6ffb",
"pcieuni__io__compat_8h.html",
"struct_chimera_t_k_1_1_dummy_backend_1_1_address_range.html",
"struct_chimera_t_k_1_1_l_n_m_backend_1_1_undecorated_params.html#af339dfb7c8a425dff7a7d949bcc1f9dd",
"struct_chimera_t_k_1_1_unified_backend_test_1_1_exception_reporting_backend.html#a6009c2a1bd6f0667c503e909c3d59a8a",
"struct_dummy_for_cleanup_check.html#a7d3c15281246ec70a9977004d4fb02c3",
"struct_muxed_area2.html#aef0785fa08b034ab77a82bc0bd87c85d",
"struct_reg_channel3.html#a2deccd8e20556ae067a9ea66ca16524f",
"struct_reg_word_firmware_with_math___r.html#a4fb589ea22eb1afe9d112e53cd0bd8ef",
"struct_variable_register_descriptor_base.html#aad5338fa118d3ab730d74ed3e031034a",
"test_dummy_register_accessor_8cpp.html#a38f38ba495b8a4f934b9d5813da42bde",
"test_l_map_tag_modifier_8cc.html",
"test_raw_converter_8cpp.html#ac50a762fe400679331c3ecd823c5293e",
"test_type_changing_decorator_8cpp.html#ac97cf216f9545c522c7b49940f654dd1"
];

var SYNCONMSG = 'click to disable panel synchronisation';
var SYNCOFFMSG = 'click to enable panel synchronisation';